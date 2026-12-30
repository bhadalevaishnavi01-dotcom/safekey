<?php
declare(strict_types=1);
session_start();
header('Content-Type: application/json');
require_once __DIR__ . '/../config/db.php';

$input = json_decode(file_get_contents('php://input'), true) ?? [];
$name = trim($input['name'] ?? '');
$email = strtolower(trim($input['email'] ?? ''));
$password = (string)($input['password'] ?? '');

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($password) < 6) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'message' => 'Provide valid name, email, and password (min 6 chars).']);
    exit;
}

$stmt = $pdo->prepare('SELECT id FROM users WHERE email = ?');
$stmt->execute([$email]);
if ($stmt->fetch()) {
    http_response_code(409);
    echo json_encode(['ok' => false, 'message' => 'Email is already registered.']);
    exit;
}

$hash = password_hash($password, PASSWORD_DEFAULT);
$token = bin2hex(random_bytes(16));

$pdo->beginTransaction();
try {
    $insUser = $pdo->prepare('INSERT INTO users (full_name, email, password_hash) VALUES (?, ?, ?)');
    $insUser->execute([$name, $email, $hash]);
    $userId = (int)$pdo->lastInsertId();

    $insProfile = $pdo->prepare(
        'INSERT INTO emergency_profiles (user_id, public_token, patient_name) VALUES (?, ?, ?)'
    );
    $insProfile->execute([$userId, $token, $name]);

    $pdo->commit();

    $_SESSION['user_id'] = $userId;
    $_SESSION['user_name'] = $name;
    $_SESSION['user_email'] = $email;

    echo json_encode([
        'ok' => true,
        'user' => ['id' => $userId, 'name' => $name, 'email' => $email],
        'public_token' => $token
    ]);
} catch (Throwable $e) {
    $pdo->rollBack();
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => 'Registration failed.']);
}
