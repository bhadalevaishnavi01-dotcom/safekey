<?php
declare(strict_types=1);
session_start();
header('Content-Type: application/json');
require_once __DIR__ . '/../config/db.php';

$input = json_decode(file_get_contents('php://input'), true) ?? [];
$email = strtolower(trim($input['email'] ?? ''));
$password = (string)($input['password'] ?? '');

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || $password === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'message' => 'Email and password are required.']);
    exit;
}

$stmt = $pdo->prepare('SELECT id, full_name, email, password_hash FROM users WHERE email = ? LIMIT 1');
$stmt->execute([$email]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$user || !password_verify($password, $user['password_hash'])) {
    http_response_code(401);
    echo json_encode(['ok' => false, 'message' => 'Invalid email or password.']);
    exit;
}

$userId = (int)$user['id'];

$tokStmt = $pdo->prepare('SELECT public_token FROM emergency_profiles WHERE user_id = ? LIMIT 1');
$tokStmt->execute([$userId]);
$row = $tokStmt->fetch(PDO::FETCH_ASSOC);
$publicToken = (string)($row['public_token'] ?? '');

if ($row && $publicToken === '') {
    $publicToken = bin2hex(random_bytes(16));
    $upd = $pdo->prepare('UPDATE emergency_profiles SET public_token = ? WHERE user_id = ?');
    $upd->execute([$publicToken, $userId]);
} elseif (!$row) {
    $publicToken = bin2hex(random_bytes(16));
    $ins = $pdo->prepare('INSERT INTO emergency_profiles (user_id, public_token) VALUES (?, ?)');
    $ins->execute([$userId, $publicToken]);
}

session_regenerate_id(true);
$_SESSION['user_id'] = $userId;
$_SESSION['user_name'] = $user['full_name'];
$_SESSION['user_email'] = $user['email'];

echo json_encode([
    'ok' => true,
    'public_token' => $publicToken,
    'user' => [
        'id' => $userId,
        'name' => $user['full_name'],
        'email' => $user['email']
    ]
]);