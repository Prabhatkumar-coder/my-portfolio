<?php
include "db.php";

$name = $_POST['name'];
$email = $_POST['email'];
$message = $_POST['message'];

/* 1️⃣ SAVE TO DATABASE */
$sql = "INSERT INTO contacts (name, email, message)
        VALUES ('$name', '$email', '$message')";

if ($conn->query($sql)) {

  /* 2️⃣ EMAIL NOTIFICATION TO YOU */
  $to = "prabhatkumar.08797@gmail.com";   // 🔴 YOUR EMAIL
  $subject = "📩 New Portfolio Contact Message";

  $body = "
  You received a new message from your portfolio website:

  Name: $name
  Email: $email

  Message:
  $message
  ";

  $headers = "From: Portfolio Website <no-reply@yourdomain.com>";

  mail($to, $subject, $body, $headers);

  /* 3️⃣ AUTO-REPLY TO USER (OPTIONAL) */
  $userSubject = "Thank you for contacting me!";
  $userBody = "
  Hi $name,

  Thank you for reaching out to me.
  I have received your message and will get back to you soon.

  Regards,
  Prabhat Kumar
  ";

  $userHeaders = "From: Prabhat Kumar <prabhatkumar.08797@gmail.com>";
  mail($email, $userSubject, $userBody, $userHeaders);

  echo "success";

} else {
  echo "error";
}
?>
