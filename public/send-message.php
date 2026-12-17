<?php

declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

header('Content-Type: application/json; charset=utf-8');

// ==========================================
// SMTP CONFIGURATION
// ==========================================

define('SMTP_HOST', 'mail.docmotez.com');
define('SMTP_USERNAME', 'info@docmotez.com');
define('SMTP_PASSWORD', 'Yaa@2019');
define('SMTP_PORT', 465);
define('SMTP_ENCRYPTION', 'tls'); // tls or ssl

define('RECEIVER_EMAIL', 'info@docmotez.com');
define('SENDER_EMAIL', 'info@docmotez.com');
define('SENDER_NAME', 'Docmotez Website');

// ==========================================
// JSON RESPONSE
// ==========================================

function sendResponse(int $status, array $data): void
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

// ==========================================
// REQUEST VALIDATION
// ==========================================

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');

    sendResponse(405, [
        'success' => false,
        'error' => 'Method not allowed'
    ]);
}

// ==========================================
// LOAD PHPMailer
// ==========================================

$autoload = __DIR__ . '/vendor/autoload.php';

if (!file_exists($autoload)) {
    error_log('PHPMailer autoload.php not found.');

    sendResponse(500, [
        'success' => false,
        'error' => 'Email service is unavailable.'
    ]);
}

require_once $autoload;

// ==========================================
// READ REQUEST DATA
// ==========================================

$data = $_POST;

$contentType = $_SERVER['CONTENT_TYPE'] ?? '';

if (stripos($contentType, 'application/json') !== false) {

    $raw = file_get_contents('php://input');
    $decoded = json_decode($raw, true);

    if (json_last_error() !== JSON_ERROR_NONE) {
        sendResponse(400, [
            'success' => false,
            'error' => 'Invalid JSON request.'
        ]);
    }

    if (is_array($decoded)) {
        $data = $decoded;
    }
}

if (!is_array($data) || empty($data)) {
    sendResponse(400, [
        'success' => false,
        'error' => 'Invalid form submission.'
    ]);
}

// ==========================================
// GET FORM FIELDS
// ==========================================

$name = trim((string)($data['name'] ?? ''));
$email = trim((string)($data['email'] ?? ''));
$phone = trim((string)($data['phone'] ?? ''));

$department = trim(
    (string)($data['department'] ?? 'General Patient Inquiries')
);

$preferredMode = trim(
    (string)($data['preferredMode'] ?? 'In-Clinic Appointment')
);

$message = trim((string)($data['message'] ?? ''));

// ==========================================
// VALIDATE FIELDS
// ==========================================

if ($name === '' || $email === '' || $message === '') {
    sendResponse(400, [
        'success' => false,
        'error' => 'Full Name, Email Address, and Message are required.'
    ]);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    sendResponse(400, [
        'success' => false,
        'error' => 'Please provide a valid email address.'
    ]);
}

if (
    strlen($name) > 150 ||
    strlen($email) > 254 ||
    strlen($phone) > 30 ||
    strlen($department) > 150 ||
    strlen($preferredMode) > 150 ||
    strlen($message) > 10000
) {
    sendResponse(400, [
        'success' => false,
        'error' => 'One or more fields exceed the allowed length.'
    ]);
}

// ==========================================
// EMAIL CONTENT
// ==========================================

$subject = "Clinical Inquiry: {$department} - {$name}";

$body =
    "New Clinical Inquiry\n" .
    "============================\n\n" .
    "Full Name: {$name}\n" .
    "Email Address: {$email}\n" .
    "Phone Number: " . ($phone ?: 'Not provided') . "\n" .
    "Department / Purpose: {$department}\n" .
    "Preferred Consultation Format: {$preferredMode}\n\n" .
    "Message / Clinical Summary:\n" .
    "----------------------------\n" .
    "{$message}\n\n" .
    "Sent from Docmotez Website\n";

// ==========================================
// SEND EMAIL USING SMTP
// ==========================================

$mail = new PHPMailer(true);

try {

    $mail->isSMTP();

    $mail->Host = SMTP_HOST;
    $mail->SMTPAuth = true;

    $mail->Username = SMTP_USERNAME;
    $mail->Password = SMTP_PASSWORD;

    $mail->Port = SMTP_PORT;

    if (SMTP_ENCRYPTION === 'ssl') {
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    } else {
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    }

    $mail->Timeout = 20;
    $mail->CharSet = 'UTF-8';

    // Sender
    $mail->setFrom(
        SENDER_EMAIL,
        SENDER_NAME
    );

    // Receiver
    $mail->addAddress(RECEIVER_EMAIL);

    // Customer reply address
    $mail->addReplyTo($email, $name);

    // Email content
    $mail->isHTML(false);
    $mail->Subject = $subject;
    $mail->Body = $body;

    // Send
    $mail->send();

    sendResponse(200, [
        'success' => true,
        'message' => 'Your inquiry has been submitted successfully.'
    ]);

} catch (Exception $e) {

    error_log(
        'Docmotez SMTP Error: ' . $mail->ErrorInfo
    );

    sendResponse(500, [
        'success' => false,
        'error' => 'Failed to send email. Please try again later.'
    ]);

} catch (Throwable $e) {

    error_log(
        'Docmotez Email Error: ' . $e->getMessage()
    );

    sendResponse(500, [
        'success' => false,
        'error' => 'Email service is temporarily unavailable.'
    ]);
}