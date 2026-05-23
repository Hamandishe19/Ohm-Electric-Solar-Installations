<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/phpmailer/PHPMailer.php';
require __DIR__ . '/phpmailer/SMTP.php';
require __DIR__ . '/phpmailer/Exception.php';

header("Content-Type: application/json");

// Only POST allowed
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed"]);
    exit;
}

// Read JSON
$data = json_decode(file_get_contents("php://input"), true);

// Basic validation
if (
    empty($data["name"]) ||
    empty($data["email"]) ||
    empty($data["message"])
) {
    http_response_code(400);
    echo json_encode(["error" => "Missing required fields"]);
    exit;
}

// Honeypot (spam protection)
if (!empty($data["company"])) {
    echo json_encode(["success" => true]);
    exit;
}

// Sanitize
$name    = htmlspecialchars(trim($data["name"]));
$email   = filter_var(trim($data["email"]), FILTER_VALIDATE_EMAIL);
$phone   = htmlspecialchars(trim($data["phone"] ?? "N/A"));
$message = htmlspecialchars(trim($data["message"]));
$service = htmlspecialchars(trim($data["subject"] ?? "General Enquiry"));

if (!$email) {
    http_response_code(400);
    echo json_encode(["error" => "Invalid email"]);
    exit;
}

// Email subject = Service Interested In
$subject = "Contact Form – $service";

// Email body
$body = "
New Contact Form Message

Name: $name
Email: $email
Phone: $phone
Service Interested In: $service

Message:
$message
";

try {
    var_dump(class_exists('PHPMailer\PHPMailer\PHPMailer'));
exit;

    $mail = new PHPMailer(true);

    // SMTP config
    $mail->isSMTP();
    $mail->Host       = 'smtp.gmail.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = 'ohmelectricnsolar@gmail.com'; // your Gmail
    $mail->Password   = 'YOUR_APP_PASSWORD';           // 16-char app password
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;

    // Sender & recipient
    $mail->setFrom('ohmelectricnsolar@gmail.com', 'Ohm Electric Website');
    $mail->addAddress('ohmelectricnsolar@gmail.com'); // receiver

    // Reply to form submitter
    $mail->addReplyTo($email, $name);

    // Email content
    $mail->Subject = $subject;
    $mail->Body    = $body;
    $mail->isHTML(false); // plain text

    $mail->send();
    echo json_encode(["success" => true]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => "Message could not be sent. Mailer Error: {$mail->ErrorInfo}"]);
}
