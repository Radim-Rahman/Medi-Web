<?php
// This script receives the appointment form data and emails it to
// the hospital's inbox using PHPMailer + Gmail SMTP.

require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    die('Invalid request.');
}

// ---------- 1. Collect and clean the form data ----------
$name    = htmlspecialchars(trim($_POST['full_name'] ?? ''));
$email   = htmlspecialchars(trim($_POST['email'] ?? ''));
$phone   = htmlspecialchars(trim($_POST['phone'] ?? ''));
$dept    = htmlspecialchars(trim($_POST['department'] ?? ''));
$doctor  = htmlspecialchars(trim($_POST['doctor'] ?? ''));
$date    = htmlspecialchars(trim($_POST['appointment_date'] ?? ''));
$time    = htmlspecialchars(trim($_POST['appointment_time'] ?? ''));
$message = htmlspecialchars(trim($_POST['message'] ?? ''));

if ($name === '' || $email === '' || $phone === '') {
    die('Please fill in all required fields.');
}

// ---------- 2. Build the email ----------
$mail = new PHPMailer(true);

try {
    // --- Gmail SMTP settings (same setup as the Dami Hospital project) ---
    $mail->isSMTP();
    $mail->Host       = 'smtp.gmail.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = 'your-gmail-address@gmail.com';   // <-- put your Gmail address here
    $mail->Password   = 'your-16-digit-app-password';     // <-- Gmail App Password, not your normal password
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;

    // --- Who it's from / who it goes to ---
    $mail->setFrom('your-gmail-address@gmail.com', 'MediCare Hospital Website');
    $mail->addAddress('your-gmail-address@gmail.com', 'MediCare Hospital');  // <-- your inbox
    $mail->addReplyTo($email, $name); // so you can just hit "Reply" to answer the patient

    // --- Email content ---
    $mail->isHTML(true);
    $mail->Subject = 'New Appointment Request - ' . $name;
    $mail->Body    = "
        <h2>New Appointment Request</h2>
        <p><strong>Name:</strong> $name</p>
        <p><strong>Email:</strong> $email</p>
        <p><strong>Phone:</strong> $phone</p>
        <p><strong>Department:</strong> $dept</p>
        <p><strong>Doctor:</strong> $doctor</p>
        <p><strong>Preferred Date:</strong> $date</p>
        <p><strong>Preferred Time:</strong> $time</p>
        <p><strong>Message:</strong><br>" . nl2br($message) . "</p>
    ";

    $mail->send();
    header('Location: appointment-success.html');
    exit;

} catch (Exception $e) {
    echo "Sorry, the appointment could not be sent. Error: {$mail->ErrorInfo}";
}
