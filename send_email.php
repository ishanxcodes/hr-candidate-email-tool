<?php

$name = $_POST['name'];
$email = $_POST['email'];
$position = $_POST['position'];
$status = $_POST['status'];

$subject = "Regarding Your Job Application";

if ($status === "selected") {
    $message = "Dear $name,

We are pleased to inform you that you have been selected for the position of $position.

Please reply to this email to confirm your acceptance.

Best regards,
HR Team";
} else {
    $message = "Dear $name,

Thank you for applying for the position of $position.

We regret to inform you that we have decided to move forward with other candidates.

Best regards,
HR Team";
}

$headers = "From: hr@company.com";

if (mail($email, $subject, $message, $headers)) {
    echo "✅ Email sent successfully!";
} else {
    echo "❌ Failed to send email.";
}
?>
