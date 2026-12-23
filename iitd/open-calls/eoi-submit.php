<?php
/**
 * NZII open calls: receives the expression of interest (EOI) form on /open-calls/ (#apply), emails it to NZII
 * with the CV attached, and keeps a copy on the server outside the website folder.
 *
 * Only on the IIT Delhi server: `npm run build:iitd` copies this folder into the build and points the form here.
 * The Vercel review copy has no PHP, so its form stays a preview.
 */
declare(strict_types=1);
date_default_timezone_set('Asia/Kolkata');

// TESTING: PBH's address while the form is tested. Change back to 'ashwinim.cstaff@iitd.ac.in' (confirmed by NZII, 23 Dec 2026) before launch.
const TO = 'tech.consultant@purplebluehouse.com';
const FROM = '';                            // sender address, once IIT Delhi CSC names one; empty = the server's default sender
const MAX_FILES_BYTES = 20 * 1024 * 1024;   // the form allows up to 20 MB of CV files
const MAX_PER_HOUR = 10;                    // submissions per visitor address per hour
// copies: /var/www/nzii/https/eoi-submissions (the website folder is /var/www/nzii/https/html, so this is not public)
define('STORE', dirname(__DIR__, 2) . '/eoi-submissions');

// The form's questions, in order: name => [label, required]
const FIELDS = [
    'call'                 => ['Call', true],
    'callTitle'            => ['Call title', false],
    'name'                 => ['Name', true],
    'designation'          => ['Designation', true],
    'department'           => ['Department', true],
    'institution'          => ['Institution', true],
    'email'                => ['Email', true],
    'profileUrl'           => ['Profile page', true],
    'appType'              => ['Type of application', true],
    'expertise'            => ['Expertise', true],
    'interest'             => ['Why this call', true],
    'ideas'                => ['Initial research ideas', false],
    'researcherMonths'     => ['Researcher needed for (months)', true],
    'researcherBackground' => ['Background the researcher needs', true],
    'phdExchange'          => ['Would send own PhD student', true],
    'phdMonths'            => ['PhD student for (months)', false],
    'groupMembers'         => ['Group members', false],
    'recommendations'      => ['Researchers recommended', false],
];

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
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== ($_SERVER['HTTP_HOST'] ?? '')) {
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
$sheet = STORE . '/NZII-EOI-submissions.csv';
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

// the email to NZII
$lines =["Expression of interest received from the NZII website.", '', "Reference: $ref", "Received: $received", ''];
foreach (FIELDS as $key => [$label]) {
    if ($answers[$key] === '') continue;
    $lines[] = "$label:";
    $lines[] = $answers[$key];
    $lines[] = '';
}
$lines[] = 'Declaration: accepted';
$lines[] = 'Attached: ' . implode(', ', array_column($files, 'name'));
if ($sheetData !== null) $lines[] = 'Also attached: NZII-EOI-submissions.csv, every EOI received so far (opens in Excel).';
$lines[] = '';
$lines[] = 'Reply to this email to write to the applicant.';
$body = implode("\n", $lines);

$callNo = preg_replace('/[^0-9A-Za-z-]/', '', $answers['call']);
$subject = 'NZII EOI: ' . oneLine($answers['name']) . ', ' . oneLine($answers['institution']) . ' (' . ($answers['callTitle'] !== '' ? oneLine($answers['callTitle']) : $callNo) . ')';
$boundary = 'nzii-' . bin2hex(random_bytes(12));

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: multipart/mixed; boundary="' . $boundary . '"',
    'Reply-To: ' . oneLine($answers['email']),
];
if (FROM !== '') $headers[] = 'From: NZII website <' . FROM . '>';

$msg = "--$boundary\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
    . chunk_split(base64_encode($body));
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
    $stored = file_put_contents($dir . '/answers.json', json_encode(
        ['reference' => $ref, 'received' => $received, 'emailed' => $sent] + $answers,
        JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES
    )) !== false;
    foreach ($files as $file) {
        $stored = $stored && file_put_contents($dir . '/' . $file['name'], $file['data']) !== false;
    }
}

if (!$sent) error_log("NZII EOI $ref: email to " . TO . ' failed' . ($stored ? ', copy kept in ' . $dir : ' and no copy was kept'));
if (!$sent && !$stored) {
    reply(500, ['ok' => false, 'error' => 'Your EOI could not be sent. Please try again, or email it to ' . TO . '.']);
}
reply(200, ['ok' => true, 'ref' => $ref]);
