<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Kaedah permintaan tidak dibenarkan.']);
    exit;
}

$parentName = trim((string)($_POST['parent_name'] ?? ''));
$phone = trim((string)($_POST['phone'] ?? ''));
$childName = trim((string)($_POST['child_name'] ?? ''));
$level = trim((string)($_POST['level'] ?? ''));
$program = trim((string)($_POST['program'] ?? ''));
$message = trim((string)($_POST['message'] ?? ''));
$consent = isset($_POST['consent']);

if ($parentName === '' || $phone === '' || $childName === '' || $level === '' || $program === '' || !$consent) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Sila lengkapkan semua ruangan yang diperlukan.']);
    exit;
}

if (!preg_match('/^[0-9+()\s-]{8,18}$/', $phone)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Nombor telefon tidak sah.']);
    exit;
}

$clean = static fn(string $value): string => str_replace(["\r", "\n"], ' ', $value);
$configFile = __DIR__ . '/config.php';

if (!is_file($configFile)) {
    http_response_code(503);
    echo json_encode(['success' => false, 'message' => 'Borang belum dikonfigurasi oleh pemilik laman.']);
    exit;
}

$config = require $configFile;
$recipient = (string)($config['recipient_email'] ?? '');

if (!filter_var($recipient, FILTER_VALIDATE_EMAIL)) {
    http_response_code(503);
    echo json_encode(['success' => false, 'message' => 'Alamat penerima belum dikonfigurasi.']);
    exit;
}

$subject = 'Pertanyaan baharu: ' . $clean($program);
$body = implode("\n", [
    'Nama penjaga: ' . $clean($parentName),
    'Telefon: ' . $clean($phone),
    'Nama anak: ' . $clean($childName),
    'Tahun: ' . $clean($level),
    'Program: ' . $clean($program),
    '',
    'Mesej:',
    $message,
]);
$headers = [
    'From: ' . (string)($config['from_email'] ?? $recipient),
    'Content-Type: text/plain; charset=UTF-8',
];

if (!mail($recipient, $subject, $body, implode("\r\n", $headers))) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'E-mel tidak dapat dihantar oleh pelayan.']);
    exit;
}

echo json_encode(['success' => true, 'message' => 'Terima kasih! Pertanyaan anda telah dihantar.']);
