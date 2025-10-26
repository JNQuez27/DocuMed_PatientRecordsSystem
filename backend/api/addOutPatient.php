<?php
// addOutPatient.php
header('Content-Type: application/json');

// Allow React app origin
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");

// Preflight request handling
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit(0);
}

include '../db_connect.php';

// Get POSTed JSON
$input = file_get_contents('php://input');
$data = json_decode($input, true);

if (!$data) {
    echo json_encode(['success' => false, 'message' => 'Invalid JSON']);
    exit;
}

// Map fields exactly as in React form
$pr_user_id = $data['pr_user_id'] ?? 0;
$pr_fname = $data['pr_fname'] ?? '';
$pr_mname = $data['pr_mname'] ?? '';
$pr_lname = $data['pr_lname'] ?? '';
$pr_gen = $data['pr_gen'] ?? '';
$pr_age = $data['pr_age'] ?? 0;
$pr_addrs = $data['pr_addrs'] ?? '';
$pr_bdate = $data['pr_bdate'] ?? '';
$pr_bplace = $data['pr_bplace'] ?? '';
$pr_civilstat = $data['pr_civilstat'] ?? '';
$pr_number = $data['pr_number'] ?? '';
$pr_religion = $data['pr_religion'] ?? '';
$pr_occup = $data['pr_occup'] ?? '';
$month = $data['month'] ?? '';
$year = $data['year'] ?? '';
$pr_date = $data['pr_date'] ?? date('Y-m-d');

try {
    $sql = "INSERT INTO patient_record (
                pr_user_id, pr_fname, pr_mname, pr_lname, pr_gen, pr_age,
                pr_addrs, pr_bdate, pr_bplace, pr_civilstat, pr_number,
                pr_religion, pr_occup, month, year, pr_date
            ) VALUES (
                :pr_user_id, :pr_fname, :pr_mname, :pr_lname, :pr_gen, :pr_age,
                :pr_addrs, :pr_bdate, :pr_bplace, :pr_civilstat, :pr_number,
                :pr_religion, :pr_occup, :month, :year, :pr_date
            )";

    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':pr_user_id' => $pr_user_id,
        ':pr_fname' => $pr_fname,
        ':pr_mname' => $pr_mname,
        ':pr_lname' => $pr_lname,
        ':pr_gen' => $pr_gen,
        ':pr_age' => $pr_age,
        ':pr_addrs' => $pr_addrs,
        ':pr_bdate' => $pr_bdate,
        ':pr_bplace' => $pr_bplace,
        ':pr_civilstat' => $pr_civilstat,
        ':pr_number' => $pr_number,
        ':pr_religion' => $pr_religion,
        ':pr_occup' => $pr_occup,
        ':month' => $month,
        ':year' => $year,
        ':pr_date' => $pr_date
    ]);

    echo json_encode(['success' => true, 'message' => 'Patient record added successfully']);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Failed to add patient record',
        'error' => $e->getMessage()
    ]);
}
