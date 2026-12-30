<?php
declare(strict_types=1);
header('Content-Type: text/html; charset=UTF-8');
require_once __DIR__ . '/../config/db.php';

$token = preg_replace('/[^a-f0-9]/', '', strtolower((string)($_GET['token'] ?? '')));
$profile = null;

if ($token !== '') {
    $stmt = $pdo->prepare('SELECT * FROM emergency_profiles WHERE public_token = ? LIMIT 1');
    $stmt->execute([$token]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    if (is_array($row)) {
        $profile = $row;
    }
}

function e(mixed $val): string {
    return htmlspecialchars((string)($val ?? ''), ENT_QUOTES, 'UTF-8');
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>SafeKey | Emergency Card</title>
<style>
  body { font-family: Arial, sans-serif; background: #f3f8fb; color: #263b4f; margin: 0; padding: 24px; }
  .card { max-width: 620px; margin: 0 auto; background: #fff; border-radius: 16px; padding: 24px; box-shadow: 0 12px 32px rgba(25,65,89,.08); }
  h1 { margin-top: 0; color: #17324d; font-size: 24px; }
  .row { padding: 10px 0; border-bottom: 1px solid #e6eff4; }
  .label { font-weight: 700; color: #17324d; display: block; font-size: 13px; }
  .alert { background: #fff1ee; border: 1px solid #ffd0c7; padding: 14px; border-radius: 10px; margin-bottom: 16px; color: #8c392b; }
</style>
</head>
<body>
<div class="card">
  <?php if (!$profile): ?>
    <h1>Emergency Profile Not Found</h1>
    <p>This QR link is invalid or inactive.</p>
  <?php else: ?>
    <div class="alert"><strong>SafeKey Emergency View</strong> — Information card only; call local emergency services for urgent medical help.</div>
    <h1><?= e($profile['patient_name'] ?: 'Unnamed Patient') ?></h1>
    <div class="row"><span class="label">Age / Blood Group / City</span><?= e($profile['patient_age'] ?: '-') ?> yrs | Blood: <?= e($profile['patient_blood'] ?: '-') ?> | <?= e($profile['patient_city'] ?: '-') ?></div>
    <div class="row"><span class="label">Primary Emergency Contact</span><?= e($profile['contact1_name'] ?: '-') ?> (<?= e($profile['contact1_relation'] ?: '-') ?>) — <?= e($profile['contact1_phone'] ?: '-') ?></div>
    <?php if (!empty($profile['contact2_phone'])): ?>
      <div class="row"><span class="label">Secondary Contact</span><?= e($profile['contact2_name'] ?: '-') ?> — <?= e($profile['contact2_phone']) ?></div>
    <?php endif; ?>
    <div class="row"><span class="label">Allergies</span><?= nl2br(e($profile['medical_allergies'] ?: 'None listed')) ?></div>
    <div class="row"><span class="label">Medical Conditions</span><?= nl2br(e($profile['medical_conditions'] ?: 'None listed')) ?></div>
    <div class="row"><span class="label">Current Medication</span><?= nl2br(e($profile['medical_medication'] ?: 'None listed')) ?></div>
    <div class="row"><span class="label">Emergency Instructions</span><?= nl2br(e($profile['emergency_instructions'] ?: 'None listed')) ?></div>
    <div class="row"><span class="label">Healthcare Provider</span><?= e($profile['provider_name'] ?: '-') ?> <?= e(!empty($profile['provider_clinic']) ? '(' . $profile['provider_clinic'] . ')' : '') ?> <?= e($profile['provider_phone'] ?: '') ?></div>
  <?php endif; ?>
</div>
</body>
</html>