<?php
declare(strict_types=1);
session_start();
header('Content-Type: application/json');
require_once __DIR__ . '/../config/db.php';

if (empty($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['ok' => false, 'message' => 'Please log in first.']);
    exit;
}

$userId = (int)$_SESSION['user_id'];
$d = json_decode(file_get_contents('php://input'), true) ?? [];

$pick = static function (array $src, array $keys): string {
    foreach ($keys as $k) {
        if (isset($src[$k]) && is_scalar($src[$k])) {
            return trim((string)$src[$k]);
        }
    }
    return '';
};

$fields = [
    'patient_name' => $pick($d, ['patient_name', 'patientName', 'name']),
    'patient_age' => $pick($d, ['patient_age', 'patientAge', 'age']),
    'patient_blood' => $pick($d, ['patient_blood', 'patientBlood', 'blood']),
    'patient_city' => $pick($d, ['patient_city', 'patientCity', 'city']),
    'medical_conditions' => $pick($d, ['medical_conditions', 'medicalConditions', 'conditions']),
    'medical_allergies' => $pick($d, ['medical_allergies', 'medicalAllergies', 'allergies']),
    'medical_medication' => $pick($d, ['medical_medication', 'medicalMedication', 'medication']),
    'contact1_name' => $pick($d, ['contact1_name', 'contact1Name']),
    'contact1_relation' => $pick($d, ['contact1_relation', 'contact1Relation']),
    'contact1_phone' => $pick($d, ['contact1_phone', 'contact1Phone']),
    'contact2_name' => $pick($d, ['contact2_name', 'contact2Name']),
    'contact2_phone' => $pick($d, ['contact2_phone', 'contact2Phone']),
    'emergency_instructions' => $pick($d, ['emergency_instructions', 'emergencyInstructions', 'instructions']),
    'provider_name' => $pick($d, ['provider_name', 'providerName']),
    'provider_phone' => $pick($d, ['provider_phone', 'providerPhone']),
    'provider_clinic' => $pick($d, ['provider_clinic', 'providerClinic']),
];

$check = $pdo->prepare('SELECT public_token FROM emergency_profiles WHERE user_id = ? LIMIT 1');
$check->execute([$userId]);
$existing = $check->fetch(PDO::FETCH_ASSOC);

if ($existing) {
    $sql = 'UPDATE emergency_profiles SET
        patient_name = :patient_name,
        patient_age = :patient_age,
        patient_blood = :patient_blood,
        patient_city = :patient_city,
        medical_conditions = :medical_conditions,
        medical_allergies = :medical_allergies,
        medical_medication = :medical_medication,
        contact1_name = :contact1_name,
        contact1_relation = :contact1_relation,
        contact1_phone = :contact1_phone,
        contact2_name = :contact2_name,
        contact2_phone = :contact2_phone,
        emergency_instructions = :emergency_instructions,
        provider_name = :provider_name,
        provider_phone = :provider_phone,
        provider_clinic = :provider_clinic
        WHERE user_id = :user_id';

    $stmt = $pdo->prepare($sql);
    $params = $fields;
    $params['user_id'] = $userId;
    $stmt->execute($params);
    $publicToken = (string)($existing['public_token'] ?? '');
} else {
    $publicToken = bin2hex(random_bytes(16));
    $sql = 'INSERT INTO emergency_profiles (
        user_id, public_token,
        patient_name, patient_age, patient_blood, patient_city,
        medical_conditions, medical_allergies, medical_medication,
        contact1_name, contact1_relation, contact1_phone,
        contact2_name, contact2_phone,
        emergency_instructions, provider_name, provider_phone, provider_clinic
    ) VALUES (
        :user_id, :public_token,
        :patient_name, :patient_age, :patient_blood, :patient_city,
        :medical_conditions, :medical_allergies, :medical_medication,
        :contact1_name, :contact1_relation, :contact1_phone,
        :contact2_name, :contact2_phone,
        :emergency_instructions, :provider_name, :provider_phone, :provider_clinic
    )';

    $stmt = $pdo->prepare($sql);
    $params = $fields;
    $params['user_id'] = $userId;
    $params['public_token'] = $publicToken;
    $stmt->execute($params);
}

$get = $pdo->prepare('SELECT * FROM emergency_profiles WHERE user_id = ? LIMIT 1');
$get->execute([$userId]);
$profile = $get->fetch(PDO::FETCH_ASSOC) ?: [];
$publicToken = (string)($profile['public_token'] ?? $publicToken);

echo json_encode([
    'ok' => true,
    'message' => 'Profile saved to MySQL database.',
    'public_token' => $publicToken,
    'profile' => $profile
]);