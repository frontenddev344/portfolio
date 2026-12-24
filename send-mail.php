<?php
/**
 * Receives both website forms and emails them.
 * Settings: mail/config.php    Email design: mail/template.php
 */

use PHPMailer\PHPMailer\PHPMailer;

require __DIR__ . '/mail/PHPMailer/Exception.php';
require __DIR__ . '/mail/PHPMailer/PHPMailer.php';
require __DIR__ . '/mail/PHPMailer/SMTP.php';
require __DIR__ . '/mail/template.php';

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond($status, $success, $message)
{
    http_response_code($status);
    echo json_encode(['success' => $success, 'message' => $message]);
    exit;
}

/** Single-line text: control characters and line breaks become spaces. */
function field($key)
{
    $value = isset($_POST[$key]) && is_string($_POST[$key]) ? $_POST[$key] : '';
    return trim(preg_replace('/[\x00-\x1F\x7F]+/', ' ', $value));
}

function too_long($value, $max)
{
    return (function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value)) > $max;
}

/** Allows 10 messages per visitor every 10 minutes. */
function rate_limited()
{
    $ip   = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : '';
    $file = sys_get_temp_dir() . '/portfolio_form_' . md5(__DIR__ . $ip);
    $now  = time();
    $sent = is_file($file) ? array_filter(explode(',', (string) @file_get_contents($file)), function ($t) use ($now) {
        return (int) $t > $now - 600;
    }) : [];

    if (count($sent) >= 10) {
        return true;
    }
    $sent[] = $now;
    @file_put_contents($file, implode(',', $sent), LOCK_EX);
    return false;
}

if (!isset($_SERVER['REQUEST_METHOD']) || $_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, false, 'This page only accepts form submissions.');
}

$config = require __DIR__ . '/mail/config.php';
$thanks = "Thank you! Your message has been sent. I'll get back to you soon.";

// Hidden field that people never see. If it is filled in, the sender is a bot.
if (field('website') !== '') {
    respond(200, true, $thanks);
}

$isPopup = field('form_type') === 'popup';
$name    = field('name');
$email   = field('email');
$phone   = field('phone');
$message = isset($_POST['message']) && is_string($_POST['message'])
    ? trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', '', str_replace(["\r\n", "\r"], "\n", $_POST['message'])))
    : '';

$rows = ['Name' => $name, 'Email' => $email];
if ($isPopup) {
    $topic = field('interest');
    $rows += ['Phone' => $phone, 'Interested in' => $topic, 'Needs help with' => field('project')];
    $complete = $topic !== '' && $rows['Needs help with'] !== '';
} else {
    $topic = field('projectType');
    $rows += ['Company' => field('company'), 'Project type' => $topic];
    $complete = $topic !== '' && $message !== '';
}

if ($name === '' || $email === '' || !$complete) {
    respond(422, false, 'Please fill in all required fields.');
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, false, 'Please enter a valid email address.');
}
foreach ($rows as $value) {
    if (too_long($value, 200)) {
        respond(422, false, 'One of the fields is too long. Please shorten it.');
    }
}
if (too_long($message, 5000)) {
    respond(422, false, 'Your message is too long. Please keep it under 5000 characters.');
}
if (rate_limited()) {
    respond(429, false, 'Too many messages were sent. Please try again in a few minutes.');
}

$received = new DateTime('now', new DateTimeZone($config['timezone']));
$content  = [
    'site_name' => $config['site_name'],
    'source'    => $isPopup ? 'project popup form' : 'contact form',
    'name'      => $name,
    'email'     => $email,
    'phone'     => $phone,
    'rows'      => array_filter($rows, 'strlen'),
    'message'   => $message,
    'received'  => $received->format('j F Y, g:i A T'),
];

try {
    $mail = new PHPMailer(true);
    $mail->CharSet = PHPMailer::CHARSET_UTF8;

    $password = str_replace(' ', '', $config['smtp_password']);
    if ($password !== '') {
        $mail->isSMTP();
        $mail->Host       = $config['smtp_host'];
        $mail->Port       = $config['smtp_port'];
        $mail->SMTPSecure = $config['smtp_secure'];
        $mail->SMTPAuth   = true;
        $mail->Username   = $config['smtp_username'];
        $mail->Password   = $password;
        $mail->Timeout    = 20;
        $from = $config['smtp_username'];
    } else {
        $mail->isMail();
        $host = isset($_SERVER['SERVER_NAME']) ? preg_replace('/^www\./i', '', $_SERVER['SERVER_NAME']) : '';
        $from = $config['from_email'] !== '' ? $config['from_email'] : 'noreply@' . $host;
        if (!PHPMailer::validateAddress($from)) {
            $from = $config['to_email'];
        }
    }

    $mail->setFrom($from, $config['site_name']);
    $mail->addAddress($config['to_email']);
    $mail->addReplyTo($email, $name);
    $mail->isHTML(true);
    $mail->Subject = 'New inquiry from ' . $name . ': ' . $topic;
    $mail->Body    = build_html_email($content);
    $mail->AltBody = build_text_email($content);
    $mail->send();
} catch (Throwable $error) {
    // The real reason goes to the server's error log, not to the visitor.
    error_log('Portfolio form email failed: ' . $error->getMessage());
    respond(500, false, 'Sorry, your message could not be sent. Please try again later.');
}

respond(200, true, $thanks);
