<?php
/**
 * NZII open calls: settings shared by the EOI form (eoi-submit.php) and the page where the NZII team
 * sees every EOI (submissions/). Not a page: .htaccess refuses it to browsers.
 */
declare(strict_types=1);
date_default_timezone_set('Asia/Kolkata');

// receives every EOI (confirmed by NZII, 23 Dec 2026)
const TO = 'ashwinim.cstaff@iitd.ac.in';
const FROM = '';                            // sender address, once IIT Delhi CSC names one; empty = the server's default sender
const SITE = 'https://nzii.iitd.ac.in';     // used for the link in the email
const SUBMISSIONS_PAGE = SITE . '/open-calls/submissions/';

// copies: /var/www/nzii/https/eoi-submissions (the website folder is /var/www/nzii/https/html, so this is not public)
define('STORE', dirname(__DIR__, 2) . '/eoi-submissions');
define('SHEET', STORE . '/NZII-EOI-submissions.csv');
// password_hash() of the submissions page password; set on the server, never in this code
define('PASSWORD_FILE', STORE . '/.page-password');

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

const REF_PATTERN = '/^NZII-EOI-\d{8}-\d{6}-[0-9A-F]{4}$/';
