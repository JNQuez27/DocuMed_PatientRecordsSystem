<?php
// addPhysician.php
header('Content-Type: application/json');
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit(0);
}

include '../db_connect.php';

// Read JSON input
$data = json_decode(file_get_contents('php://input'), true);

if (!$data) {
    echo json_encode(['success' => false, 'message' => 'Invalid JSON']);
    exit;
}

// Trim input
$ph_name = trim($data['ph_name'] ?? '');
$ph_fieldofphysician = trim($data['ph_fieldofphysician'] ?? '');

// Validate
if (!$ph_name || !$ph_fieldofphysician) {
    echo json_encode(['success' => false, 'message' => 'All fields are required']);
    exit;
}

try {
    $sql = "INSERT INTO physicians (ph_name, ph_fieldofphysician, date_added) 
            VALUES (:ph_name, :ph_fieldofphysician, :date_added)";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':ph_name' => $ph_name,
        ':ph_fieldofphysician' => $ph_fieldofphysician,
        ':date_added' => date('Y-m-d H:i:s')
    ]);

    echo json_encode(['success' => true, 'message' => 'Physician added successfully']);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Failed to add physician',
        'error' => $e->getMessage()
    ]);
}
?>
