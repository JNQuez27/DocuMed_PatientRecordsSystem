<?php
// addAdminUser.php
header('Content-Type: application/json');
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit(0);

include '../db_connect.php';

$data = json_decode(file_get_contents('php://input'), true);

$u_user = trim($data['u_user'] ?? '');
$u_pass = trim($data['u_pass'] ?? '');
$u_fname = trim($data['u_fname'] ?? '');

if (!$u_user || !$u_pass || !$u_fname) {
    echo json_encode(['success' => false, 'message' => 'All fields are required']);
    exit;
}

$hashed_pass = password_hash($u_pass, PASSWORD_BCRYPT);

try {
    $stmt = $pdo->prepare("INSERT INTO users (u_user, u_pass, u_fname, date_registered) VALUES (?, ?, ?, NOW())");
    $stmt->execute([$u_user, $hashed_pass, $u_fname]);
    echo json_encode(['success' => true, 'message' => 'Admin user added successfully']);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to add user', 'error' => $e->getMessage()]);
}
