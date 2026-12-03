<?php
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$data = $_POST;
if (empty($data)) {
    $raw = file_get_contents('php://input');
    $decoded = json_decode($raw, true);
    if (is_array($decoded)) {
        $data = $decoded;
    }
}

if (!is_array($data) || empty($data)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid form submission']);
    exit;
}

$name = trim($data['name'] ?? '');
$email = trim($data['email'] ?? '');
$phone = trim($data['phone'] ?? '');
$department = trim($data['department'] ?? 'General Patient Inquiries');
$preferredMode = trim($data['preferredMode'] ?? 'In-Clinic Appointment');
$message = trim($data['message'] ?? '');

if ($name === '' || $email === '' || $message === '') {
    http_response_code(400);
    echo json_encode(['error' => 'Full Name, Email Address, and Message are required.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Please provide a valid email address.']);
    exit;
}

$to = 'info@docmotez.com';
$subject = "Clinical Inquiry: {$department} - {$name}";

$body = "New Clinical Inquiry\n"
      . "====================\n"
      . "Full Name: {$name}\n"
      . "Email Address: {$email}\n"
      . "Phone Number: " . ($phone !== '' ? $phone : 'Not provided') . "\n"
      . "Department / Purpose: {$department}\n"
      . "Preferred Consultation Format: {$preferredMode}\n\n"
      . "Message / Clinical Summary:\n{$message}\n";

$headers = [
    'From: info@docmotez.com',
    "Reply-To: {$email}",
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . phpversion(),
];

if (mail($to, $subject, $body, implode("\r\n", $headers))) {
    echo json_encode(['success' => true]);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to send email. Please try again later.']);
}
