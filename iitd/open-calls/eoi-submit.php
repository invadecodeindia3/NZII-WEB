<?php
/**
 * NZII open calls: receives the expression of interest (EOI) form on /open-calls/ (#apply), emails it to NZII
 * with the CV attached, and keeps a copy on the server outside the website folder.
 *
 * Only on the IIT Delhi server: `npm run build:iitd` copies this folder into the build and points the form here.
 * The Vercel review copy has no PHP, so its form stays a preview.
 */
declare(strict_types=1);
require __DIR__ . '/eoi-config.php';

const MAX_FILES_BYTES = 20 * 1024 * 1024;   // the form allows up to 20 MB of CV files
const MAX_PER_HOUR = 10;                    // submissions per visitor address per hour

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function reply(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

function oneLine(string $s): string
{
    return trim(preg_replace('/[\r\n\t]+/', ' ', $s));
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    reply(405, ['ok' => false, 'error' => 'Use the form on the open calls page.']);
}
// a request bigger than PHP's post_max_size arrives with nothing in it
if (empty($_POST) && (int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 0) {
    reply(413, ['ok' => false, 'error' => 'The files are too large. Reduce them to 20 MB in total and try again.']);
}
// only this website's own pages may send the form
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== parse_url('http://' . ($_SERVER['HTTP_HOST'] ?? ''), PHP_URL_HOST)) {
    reply(403, ['ok' => false, 'error' => 'Use the form on the open calls page.']);
}
// hidden field that people never see: a bot filled it in, so accept quietly and drop it
if (trim((string) ($_POST['website'] ?? '')) !== '') {
    reply(200, ['ok' => true, 'ref' => 'NZII-EOI']);
}

// at most MAX_PER_HOUR submissions per visitor address per hour
if (!is_dir(STORE)) {
    @mkdir(STORE, 0770, true);
}
$rateFile = STORE . '/.rate.json';
$ipKey = hash('sha256', (string) ($_SERVER['REMOTE_ADDR'] ?? ''));
$now = time();
$fh = @fopen($rateFile, 'c+');
if ($fh && flock($fh, LOCK_EX)) {
    $rate = json_decode((string) stream_get_contents($fh), true) ?: [];
    foreach ($rate as $k => $times) {
        $rate[$k] = array_values(array_filter($times, fn ($t) => $t > $now - 3600));
        if (!$rate[$k]) unset($rate[$k]);
    }
    if (count($rate[$ipKey] ?? []) >= MAX_PER_HOUR) {
        flock($fh, LOCK_UN);
        fclose($fh);
        reply(429, ['ok' => false, 'error' => 'Too many submissions from this connection. Please try again in an hour.']);
    }
    $rate[$ipKey][] = $now;
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, json_encode($rate));
    fflush($fh);
    flock($fh, LOCK_UN);
    fclose($fh);
}

// answers
$answers = [];
$missing = [];
foreach (FIELDS as $key => [$label, $required]) {
    $v = trim(str_replace("\r\n", "\n", (string) ($_POST[$key] ?? '')));
    $v = mb_substr($v, 0, 5000);
    if ($required && $v === '') $missing[] = $label;
    $answers[$key] = $v;
}
if (($_POST['declaration'] ?? '') === '') $missing[] = 'Declaration';
if ($missing) {
    reply(422, ['ok' => false, 'error' => 'Please answer: ' . implode(', ', $missing) . '.']);
}
if (!filter_var($answers['email'], FILTER_VALIDATE_EMAIL)) {
    reply(422, ['ok' => false, 'error' => 'Please enter a valid email address.']);
}

// CV files: PDFs only, 20 MB in total
$files = [];
$f = $_FILES['cv'] ?? null;
if ($f && is_array($f['name'])) {
    $total = 0;
    foreach ($f['name'] as $i => $fname) {
        if ($f['error'][$i] === UPLOAD_ERR_NO_FILE) continue;
        if ($f['error'][$i] === UPLOAD_ERR_INI_SIZE || $f['error'][$i] === UPLOAD_ERR_FORM_SIZE) {
            reply(413, ['ok' => false, 'error' => 'A file is too large. Reduce it and try again.']);
        }
        if ($f['error'][$i] !== UPLOAD_ERR_OK || !is_uploaded_file($f['tmp_name'][$i])) {
            reply(400, ['ok' => false, 'error' => 'A file could not be uploaded. Please try again.']);
        }
        $data = (string) file_get_contents($f['tmp_name'][$i]);
        if (strncmp($data, '%PDF-', 5) !== 0) {
            reply(422, ['ok' => false, 'error' => 'The CV must be a PDF.']);
        }
        $total += strlen($data);
        $safe = preg_replace('/[^A-Za-z0-9._ -]+/', '_', basename((string) $fname)) ?: 'cv.pdf';
        if (!preg_match('/\.pdf$/i', $safe)) $safe .= '.pdf';
        $files[] = ['name' => $safe, 'data' => $data];
    }
    if ($total > MAX_FILES_BYTES) {
        reply(413, ['ok' => false, 'error' => 'The files are larger than 20 MB in total. Reduce them and try again.']);
    }
}
if (!$files) {
    reply(422, ['ok' => false, 'error' => 'Please attach the CV as a PDF.']);
}

$ref = 'NZII-EOI-' . date('Ymd-His') . '-' . strtoupper(bin2hex(random_bytes(2)));
$received = date('j F Y, H:i') . ' IST';

// the spreadsheet of every EOI so far (one row each, columns as the form's questions); opens in Excel and goes with each email
$sheet = SHEET;
$sheetData = null;
$cell = fn (string $v): string => preg_match('/^[=+\-@\t\r]/', $v) ? "'" . $v : $v;   // so Excel never runs a cell as a formula
$sh = @fopen($sheet, 'c+');
if ($sh && flock($sh, LOCK_EX)) {
    fseek($sh, 0, SEEK_END);
    if (ftell($sh) === 0) {
        fwrite($sh, "\xEF\xBB\xBF");   // UTF-8 mark, so Excel shows accented names correctly
        fputcsv($sh, array_merge(['Reference', 'Received'], array_column(FIELDS, 0), ['CV files']), ',', '"', '', "\r\n");
    }
    fputcsv($sh, array_map($cell, array_merge([$ref, $received], array_values($answers), [implode(', ', array_column($files, 'name'))])), ',', '"', '', "\r\n");
    fflush($sh);
    rewind($sh);
    $sheetData = stream_get_contents($sh);
    flock($sh, LOCK_UN);
    fclose($sh);
    @chmod($sheet, 0660);
}

// the email to NZII: a short notice (who applied, for which call); every answer is in the sheet and on the submissions page
const EMAIL_FIELDS = ['callTitle', 'name', 'designation', 'institution', 'email'];
$cvNames = implode(', ', array_column($files, 'name'));
$lines = ['New expression of interest from the NZII website.', '', "Reference: $ref", "Received: $received", ''];
foreach (EMAIL_FIELDS as $key) {
    if ($answers[$key] === '') continue;
    $lines[] = ($key === 'callTitle' ? 'Call' : FIELDS[$key][0]) . ': ' . oneLine($answers[$key]);
}
$lines[] = '';
$lines[] = 'Attached: ' . $cvNames;
if ($sheetData !== null) $lines[] = 'Also attached: NZII-EOI-submissions.csv, every EOI received so far (opens in Excel).';
$lines[] = '';
$lines[] = 'All the answers of every EOI: ' . SUBMISSIONS_PAGE;
$lines[] = 'Reply to this email to write to the applicant.';
$text = implode("\n", $lines);

$h = fn (string $s): string => htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$rows = '';
foreach (EMAIL_FIELDS as $key) {
    $label = FIELDS[$key][0] === 'Call title' ? 'Call' : FIELDS[$key][0];
    if ($answers[$key] === '') continue;
    $rows .= '<tr><td style="padding:10px 14px;border-top:1px solid #e3e6e8;color:#5b6670;font-size:13px;vertical-align:top;width:34%">' . $h($label) . '</td>'
        . '<td style="padding:10px 14px;border-top:1px solid #e3e6e8;color:#1f2d45;font-size:14px;vertical-align:top">' . nl2br($h($answers[$key])) . '</td></tr>';
}
$html = '<!DOCTYPE html><html><body style="margin:0;padding:0;background:#f5f4ef">'
    . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f4ef"><tr><td align="center" style="padding:24px 12px">'
    . '<table role="presentation" width="640" cellpadding="0" cellspacing="0" style="max-width:640px;width:100%;background:#ffffff;border:1px solid #e3e6e8;border-radius:8px;font-family:Arial,Helvetica,sans-serif">'
    . '<tr><td style="padding:22px 24px 6px;color:#2f7466;font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase">Net Zero India Initiative · Open calls</td></tr>'
    . '<tr><td style="padding:0 24px 4px;color:#1f2d45;font-size:22px;font-weight:bold">New expression of interest</td></tr>'
    . '<tr><td style="padding:0 24px 18px;color:#5b6670;font-size:14px">' . $h($answers['name']) . ', ' . $h($answers['institution']) . '<br>'
    . 'Reference <b style="color:#1f2d45">' . $h($ref) . '</b> · ' . $h($received) . '</td></tr>'
    . '<tr><td style="padding:0 10px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">' . $rows . '</table></td></tr>'
    . '<tr><td style="padding:18px 24px 4px;color:#5b6670;font-size:13px">Attached: ' . $h($cvNames)
    . ($sheetData !== null ? '<br>Also attached: NZII-EOI-submissions.csv, every EOI received so far (opens in Excel).' : '') . '</td></tr>'
    . '<tr><td style="padding:16px 24px 8px"><a href="' . $h(SUBMISSIONS_PAGE) . '" style="display:inline-block;background:#2f7466;color:#ffffff;text-decoration:none;font-size:14px;font-weight:bold;padding:11px 18px;border-radius:6px">See all the answers</a></td></tr>'
    . '<tr><td style="padding:8px 24px 22px;color:#8a949c;font-size:12px">Reply to this email to write to the applicant.</td></tr>'
    . '</table></td></tr></table></body></html>';

$callNo = preg_replace('/[^0-9A-Za-z-]/', '', $answers['call']);
$subject = 'NZII EOI: ' . oneLine($answers['name']) . ', ' . oneLine($answers['institution']) . ' (' . ($answers['callTitle'] !== '' ? oneLine($answers['callTitle']) : $callNo) . ')';
$boundary = 'nzii-' . bin2hex(random_bytes(12));
$alt = 'nzii-alt-' . bin2hex(random_bytes(12));

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: multipart/mixed; boundary="' . $boundary . '"',
    'Reply-To: ' . oneLine($answers['email']),
];
if (FROM !== '') $headers[] = 'From: NZII website <' . FROM . '>';

$msg = "--$boundary\r\nContent-Type: multipart/alternative; boundary=\"$alt\"\r\n\r\n"
    . "--$alt\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($text))
    . "--$alt\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($html))
    . "--$alt--\r\n";
foreach ($files as $file) {
    $msg .= "--$boundary\r\nContent-Type: application/pdf; name=\"{$file['name']}\"\r\n"
        . "Content-Disposition: attachment; filename=\"{$file['name']}\"\r\nContent-Transfer-Encoding: base64\r\n\r\n"
        . chunk_split(base64_encode($file['data']));
}
if ($sheetData !== null) {
    $msg .= "--$boundary\r\nContent-Type: text/csv; charset=UTF-8; name=\"NZII-EOI-submissions.csv\"\r\n"
        . "Content-Disposition: attachment; filename=\"NZII-EOI-submissions.csv\"\r\nContent-Transfer-Encoding: base64\r\n\r\n"
        . chunk_split(base64_encode($sheetData));
}
$msg .= "--$boundary--\r\n";

$sent = mail(TO, mb_encode_mimeheader($subject, 'UTF-8'), $msg, implode("\r\n", $headers), FROM !== '' ? '-f' . FROM : '');

// the copy on the server
$stored = false;
$dir = STORE . '/' . $ref;
if (@mkdir($dir, 0770, true)) {
    @chmod($dir, 02770);   // the site's group (the NZII server login included) can manage the copies
    $stored = file_put_contents($dir . '/answers.json', json_encode(
        ['reference' => $ref, 'received' => $received, 'emailed' => $sent] + $answers,
        JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES
    )) !== false;
    foreach ($files as $file) {
        $stored = $stored && file_put_contents($dir . '/' . $file['name'], $file['data']) !== false;
    }
    foreach (glob($dir . '/*') ?: [] as $f) @chmod($f, 0660);
}

if (!$sent) error_log("NZII EOI $ref: email to " . TO . ' failed' . ($stored ? ', copy kept in ' . $dir : ' and no copy was kept'));
if (!$sent && !$stored) {
    reply(500, ['ok' => false, 'error' => 'Your EOI could not be sent. Please try again, or email it to ' . TO . '.']);
}
reply(200, ['ok' => true, 'ref' => $ref]);
