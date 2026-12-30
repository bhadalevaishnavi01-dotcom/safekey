<?php
declare(strict_types=1);
session_start();
header('Content-Type: application/json');
require_once __DIR__ . '/../config/db.php';

if (empty($_SESSION['user_id'])) {
    echo json_encode(['ok' => true, 'loggedIn' => false, 'user' => null, 'profile' => null]);
    exit;
}

$userId = (int)$_SESSION['user_id'];
$stmt = $pdo->prepare('SELECT * FROM emergency_profiles WHERE user_id = ?');
$stmt->execute([$userId]);
$profile = $stmt->fetch();

echo json_encode([
    'ok' => true,
    'loggedIn' => true,
    'user' => [
        'id' => $userId,
        'name' => $_SESSION['user_name'] ?? '',
        'email' => $_SESSION['user_email'] ?? ''
    ],
    'profile' => $profile ?: null
]);
