<?php
/**
 * NZII open calls: the page where the NZII team sees every expression of interest (EOI) sent through the
 * form, downloads the Excel sheet of all of them and each applicant's CV. Behind a password.
 *
 * The password is kept only as a hash, in PASSWORD_FILE outside the website folder. To set or change it, on the server:
 *   php -r 'echo password_hash(trim(fgets(STDIN)), PASSWORD_DEFAULT);' > /var/www/nzii/https/eoi-submissions/.page-password
 * then type the new password and press Enter.
 */
declare(strict_types=1);
require dirname(__DIR__) . '/eoi-config.php';

const IDLE_MINUTES = 30;          // signed out after this long without using the page
const MAX_FAILED = 5;             // wrong passwords allowed per visitor address ...
const FAILED_WINDOW = 15 * 60;    // ... in this many seconds
const MIN_PASSWORD = 10;         // characters, for a new password

header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: no-referrer');
header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");

function h(string $s): string
{
    return htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

$https = ($_SERVER['HTTPS'] ?? '') !== '' && $_SERVER['HTTPS'] !== 'off';
$sessions = STORE . '/.sessions';
if (!is_dir($sessions)) @mkdir($sessions, 0770, true);
ini_set('session.save_path', $sessions);
ini_set('session.gc_probability', '1');
ini_set('session.gc_divisor', '50');
ini_set('session.gc_maxlifetime', (string) (IDLE_MINUTES * 60));
ini_set('session.use_strict_mode', '1');
session_name('nzii_eoi');
session_set_cookie_params(['lifetime' => 0, 'path' => '/open-calls/submissions/', 'secure' => $https, 'httponly' => true, 'samesite' => 'Strict']);
session_start();

if (isset($_SESSION['seen']) && time() - $_SESSION['seen'] > IDLE_MINUTES * 60) {
    $_SESSION = [];
    session_regenerate_id(true);
}
if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(16));
$csrf = $_SESSION['csrf'];
$signedIn = !empty($_SESSION['in']);
$self = strtok($_SERVER['REQUEST_URI'] ?? '/open-calls/submissions/', '?');
$message = '';
$pwMessage = '';

// sign in / sign out
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    if (!hash_equals($csrf, (string) ($_POST['csrf'] ?? ''))) {
        $message = 'The page had expired. Please try again.';
    } elseif (isset($_POST['signout'])) {
        $_SESSION = [];
        session_regenerate_id(true);
        header('Location: ' . $self, true, 303);
        exit;
    } elseif ($signedIn && isset($_POST['newpw'])) {
        // change the password: the current one, then the new one twice
        $hash = is_readable(PASSWORD_FILE) ? trim((string) file_get_contents(PASSWORD_FILE)) : '';
        $new = (string) $_POST['newpw'];
        if ($hash === '' || !password_verify((string) ($_POST['currentpw'] ?? ''), $hash)) {
            $pwMessage = 'The current password is not right.';
        } elseif (strlen($new) < MIN_PASSWORD) {
            $pwMessage = 'The new password needs at least ' . MIN_PASSWORD . ' characters.';
        } elseif ($new !== (string) ($_POST['newpw2'] ?? '')) {
            $pwMessage = 'The two new passwords are not the same.';
        } else {
            // written to a new file, then put in place of the old one, so the password is never half-written
            $tmp = PASSWORD_FILE . '.' . bin2hex(random_bytes(4));
            if (@file_put_contents($tmp, password_hash($new, PASSWORD_DEFAULT)) !== false && @chmod($tmp, 0660) && @rename($tmp, PASSWORD_FILE)) {
                session_regenerate_id(true);
                $_SESSION['csrf'] = bin2hex(random_bytes(16));
                $_SESSION['pwChanged'] = true;
                header('Location: ' . $self, true, 303);
                exit;
            }
            @unlink($tmp);
            $pwMessage = 'The password could not be saved. Please try again.';
        }
    } elseif (isset($_POST['password'])) {
        $failFile = STORE . '/.page-failed.json';
        $ipKey = hash('sha256', (string) ($_SERVER['REMOTE_ADDR'] ?? ''));
        $now = time();
        $fh = @fopen($failFile, 'c+');
        $fails = [];
        if ($fh && flock($fh, LOCK_EX)) {
            $fails = json_decode((string) stream_get_contents($fh), true) ?: [];
            foreach ($fails as $k => $times) {
                $fails[$k] = array_values(array_filter($times, fn ($t) => $t > $now - FAILED_WINDOW));
                if (!$fails[$k]) unset($fails[$k]);
            }
        }
        $hash = is_readable(PASSWORD_FILE) ? trim((string) file_get_contents(PASSWORD_FILE)) : '';
        if (count($fails[$ipKey] ?? []) >= MAX_FAILED) {
            $message = 'Too many wrong passwords. Please try again in 15 minutes.';
        } elseif ($hash === '') {
            $message = 'This page has no password yet.';
        } elseif (password_verify((string) $_POST['password'], $hash)) {
            unset($fails[$ipKey]);
            session_regenerate_id(true);
            $_SESSION['in'] = true;
            $_SESSION['seen'] = $now;
            $_SESSION['csrf'] = bin2hex(random_bytes(16));
        } else {
            $fails[$ipKey][] = $now;
            $message = 'That password is not right.';
        }
        if ($fh) {
            ftruncate($fh, 0);
            rewind($fh);
            fwrite($fh, json_encode($fails));
            fflush($fh);
            flock($fh, LOCK_UN);
            fclose($fh);
        }
        if (!empty($_SESSION['in'])) {
            header('Location: ' . $self, true, 303);
            exit;
        }
    }
}
if ($signedIn) $_SESSION['seen'] = time();
$pwChanged = !empty($_SESSION['pwChanged']);
unset($_SESSION['pwChanged']);

// downloads (signed in only): the sheet, or one CV
if ($signedIn && isset($_GET['sheet'])) {
    if (!is_readable(SHEET)) {
        http_response_code(404);
        exit('No EOIs yet.');
    }
    header('Content-Type: text/csv; charset=UTF-8');
    header('Content-Disposition: attachment; filename="NZII-EOI-submissions-' . date('Y-m-d') . '.csv"');
    header('Content-Length: ' . filesize(SHEET));
    readfile(SHEET);
    exit;
}
if ($signedIn && isset($_GET['ref'], $_GET['file'])) {
    $ref = (string) $_GET['ref'];
    $name = basename((string) $_GET['file']);
    $path = STORE . '/' . $ref . '/' . $name;
    if (!preg_match(REF_PATTERN, $ref) || !preg_match('/\.pdf$/i', $name) || !is_file($path)) {
        http_response_code(404);
        exit('File not found.');
    }
    header('Content-Type: application/pdf');
    header('Content-Disposition: attachment; filename="' . str_replace('"', '', $name) . '"');
    header('Content-Length: ' . filesize($path));
    readfile($path);
    exit;
}

// every EOI, newest first
$eois = [];
if ($signedIn) {
    foreach (glob(STORE . '/NZII-EOI-*', GLOB_ONLYDIR) ?: [] as $dir) {
        $ref = basename($dir);
        if (!preg_match(REF_PATTERN, $ref)) continue;
        $a = json_decode((string) @file_get_contents($dir . '/answers.json'), true);
        if (!is_array($a)) continue;
        $cvs = array_map('basename', glob($dir . '/*.pdf') ?: []);
        $eois[] = ['ref' => $ref, 'a' => $a, 'cvs' => $cvs];
    }
    usort($eois, fn ($x, $y) => strcmp($y['ref'], $x['ref']));
}
$calls = array_count_values(array_map(fn ($e) => (string) ($e['a']['callTitle'] ?? $e['a']['call'] ?? ''), $eois));
?><!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Expressions of interest | NZII</title>
<style>
  :root { --navy:#1f2d45; --teal:#2f7466; --muted:#5b6670; --line:#e3e6e8; --bg:#f7f6f1; }
  * { box-sizing:border-box; }
  body { margin:0; background:var(--bg); color:var(--navy); font:15px/1.5 system-ui,-apple-system,"Segoe UI",Arial,sans-serif; }
  .wrap { max-width:1040px; margin:0 auto; padding:32px 20px 60px; }
  .eyebrow { color:var(--teal); font-size:12px; font-weight:700; letter-spacing:.08em; text-transform:uppercase; }
  h1 { font-size:30px; margin:4px 0 6px; }
  .lead { color:var(--muted); margin:0 0 24px; }
  .bar { display:flex; flex-wrap:wrap; gap:12px; align-items:center; justify-content:space-between; margin-bottom:18px; }
  .btn { display:inline-block; background:var(--teal); color:#fff; border:0; border-radius:6px; padding:10px 16px; font:inherit; font-weight:600; text-decoration:none; cursor:pointer; }
  .btn.line { background:transparent; color:var(--navy); border:1px solid var(--line); }
  .card { background:#fff; border:1px solid var(--line); border-radius:8px; margin-bottom:10px; }
  .card summary { list-style:none; cursor:pointer; padding:14px 18px; display:grid; grid-template-columns:1.3fr 1.6fr 1fr; gap:12px; align-items:center; }
  .card summary::-webkit-details-marker { display:none; }
  .card summary:hover { background:#fbfbf8; }
  .name { font-weight:700; }
  .sub { color:var(--muted); font-size:13px; }
  .when { text-align:right; color:var(--muted); font-size:13px; }
  table { width:100%; border-collapse:collapse; }
  td { padding:9px 18px; border-top:1px solid var(--line); vertical-align:top; }
  td:first-child { color:var(--muted); font-size:13px; width:32%; }
  .files { padding:12px 18px 16px; border-top:1px solid var(--line); display:flex; flex-wrap:wrap; gap:8px; }
  .chip { display:inline-block; border:1px solid var(--line); border-radius:999px; padding:4px 12px; font-size:13px; color:var(--teal); text-decoration:none; }
  .counts { display:flex; flex-wrap:wrap; gap:8px; margin:0 0 18px; }
  .count { background:#fff; border:1px solid var(--line); border-radius:6px; padding:6px 12px; font-size:13px; color:var(--muted); }
  .count b { color:var(--navy); }
  .login { max-width:380px; margin:10vh auto 0; background:#fff; border:1px solid var(--line); border-radius:10px; padding:28px; }
  label { display:block; font-size:13px; color:var(--muted); margin:16px 0 6px; }
  input[type=password] { width:100%; padding:10px 12px; border:1px solid #cfd5d9; border-radius:6px; font:inherit; }
  .ok { background:#e8f3ef; color:#1f5c4f; border-radius:6px; padding:10px 14px; font-size:14px; margin:0 0 16px; }
  .pwbox { background:#fff; border:1px solid var(--line); border-radius:8px; padding:12px 18px; margin:0 0 18px; max-width:420px; }
  .pwbox summary { cursor:pointer; font-weight:600; }
  .pwbox input[type=password] { width:100%; padding:10px 12px; border:1px solid #cfd5d9; border-radius:6px; font:inherit; }
  .msg { background:#fdf0ee; color:#8a2c1d; border-radius:6px; padding:8px 12px; font-size:14px; margin-top:14px; }
  .empty { background:#fff; border:1px dashed var(--line); border-radius:8px; padding:28px; color:var(--muted); text-align:center; }
  @media (max-width:700px) { .card summary { grid-template-columns:1fr; gap:2px; } .when { text-align:left; } td { display:block; border:0; padding:4px 18px; } td:first-child { width:auto; padding-top:10px; } }
</style>
</head>
<body>
<?php if (!$signedIn): ?>
  <form class="login" method="post" action="<?= h($self) ?>">
    <div class="eyebrow">Net Zero India Initiative</div>
    <h1 style="font-size:24px">Expressions of interest</h1>
    <p class="lead" style="margin:0">For the NZII team. Enter the password to see every EOI received through the website.</p>
    <label for="pw">Password</label>
    <input id="pw" type="password" name="password" autocomplete="current-password" required autofocus>
    <input type="hidden" name="csrf" value="<?= h($csrf) ?>">
    <?php if ($message !== ''): ?><div class="msg"><?= h($message) ?></div><?php endif; ?>
    <p style="margin:18px 0 0"><button class="btn" type="submit">Sign in</button></p>
  </form>
<?php else: ?>
  <div class="wrap">
    <div class="eyebrow">Net Zero India Initiative · Open calls</div>
    <h1>Expressions of interest</h1>
    <p class="lead"><?= count($eois) === 1 ? '1 EOI received' : count($eois) . ' EOIs received' ?>, newest first. Click a name to see all the answers and the CV.</p>
    <div class="bar">
      <a class="btn" href="?sheet=1">Download the Excel sheet (all EOIs)</a>
      <form method="post" action="<?= h($self) ?>" style="margin:0">
        <input type="hidden" name="csrf" value="<?= h($csrf) ?>">
        <button class="btn line" type="submit" name="signout" value="1">Sign out</button>
      </form>
    </div>
    <?php if ($pwChanged): ?><div class="ok">The password has been changed. Use the new one from now on.</div><?php endif; ?>
    <details class="pwbox"<?= $pwMessage !== '' ? ' open' : '' ?>>
      <summary>Change password</summary>
      <form method="post" action="<?= h($self) ?>">
        <input type="hidden" name="csrf" value="<?= h($csrf) ?>">
        <label for="cpw">Current password</label>
        <input id="cpw" type="password" name="currentpw" autocomplete="current-password" required>
        <label for="npw">New password (at least <?= MIN_PASSWORD ?> characters)</label>
        <input id="npw" type="password" name="newpw" autocomplete="new-password" minlength="<?= MIN_PASSWORD ?>" required>
        <label for="npw2">New password again</label>
        <input id="npw2" type="password" name="newpw2" autocomplete="new-password" minlength="<?= MIN_PASSWORD ?>" required>
        <?php if ($pwMessage !== ''): ?><div class="msg"><?= h($pwMessage) ?></div><?php endif; ?>
        <p style="margin:16px 0 0"><button class="btn" type="submit">Save new password</button></p>
      </form>
    </details>
    <?php if (count($calls) > 1): ?>
      <div class="counts"><?php foreach ($calls as $call => $n): ?><span class="count"><b><?= (int) $n ?></b> · <?= h($call) ?></span><?php endforeach; ?></div>
    <?php endif; ?>
    <?php if (!$eois): ?>
      <div class="empty">No EOIs yet. Each one sent through the form will appear here.</div>
    <?php endif; ?>
    <?php foreach ($eois as $e): $a = $e['a']; ?>
      <details class="card">
        <summary>
          <div><div class="name"><?= h((string) ($a['name'] ?? '')) ?></div><div class="sub"><?= h((string) ($a['designation'] ?? '')) ?>, <?= h((string) ($a['institution'] ?? '')) ?></div></div>
          <div class="sub"><?= h((string) ($a['callTitle'] ?? $a['call'] ?? '')) ?></div>
          <div class="when"><?= h((string) ($a['received'] ?? '')) ?><br><?= h($e['ref']) ?></div>
        </summary>
        <table>
          <?php foreach (FIELDS as $key => [$label]): if ($key === 'call' || ($a[$key] ?? '') === '') continue; ?>
            <tr><td><?= h($label) ?></td><td><?php
              $v = (string) $a[$key];
              if ($key === 'email') echo '<a href="mailto:' . h($v) . '">' . h($v) . '</a>';
              elseif ($key === 'profileUrl' && preg_match('#^https?://#i', $v)) echo '<a href="' . h($v) . '" rel="noopener noreferrer" target="_blank">' . h($v) . '</a>';
              else echo nl2br(h($v));
            ?></td></tr>
          <?php endforeach; ?>
        </table>
        <div class="files">
          <?php foreach ($e['cvs'] as $cv): ?>
            <a class="chip" href="?ref=<?= rawurlencode($e['ref']) ?>&amp;file=<?= rawurlencode($cv) ?>">CV: <?= h($cv) ?></a>
          <?php endforeach; ?>
        </div>
      </details>
    <?php endforeach; ?>
  </div>
<?php endif; ?>
</body>
</html>
