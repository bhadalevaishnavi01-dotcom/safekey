CREATE DATABASE IF NOT EXISTS safekey_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE safekey_db;

CREATE TABLE users (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE emergency_profiles (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL UNIQUE,
    public_token VARCHAR(64) NOT NULL UNIQUE,
    patient_name VARCHAR(120) DEFAULT '',
    patient_age VARCHAR(10) DEFAULT '',
    patient_blood VARCHAR(10) DEFAULT '',
    patient_city VARCHAR(100) DEFAULT '',
    medical_conditions TEXT,
    medical_allergies TEXT,
    medical_medication TEXT,
    contact1_name VARCHAR(120) DEFAULT '',
    contact1_relation VARCHAR(80) DEFAULT '',
    contact1_phone VARCHAR(40) DEFAULT '',
    contact2_name VARCHAR(120) DEFAULT '',
    contact2_phone VARCHAR(40) DEFAULT '',
    emergency_instructions TEXT,
    provider_name VARCHAR(120) DEFAULT '',
    provider_phone VARCHAR(40) DEFAULT '',
    provider_clinic VARCHAR(160) DEFAULT '',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_profile_user FOREIGN KEY (user_id)
        REFERENCES users(id) ON DELETE CASCADE
);
