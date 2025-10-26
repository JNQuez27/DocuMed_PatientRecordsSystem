<?php
// saveOPD.php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include '../db_connect.php';

$data = json_decode(file_get_contents('php://input'), true);

if (!$data || empty($data['f_pr'])) {
    echo json_encode(['success' => false, 'message' => 'Patient ID (f_pr) is required']);
    exit;
}

// Map fields
$f_pr = $data['f_pr'];
$a_fname = $data['a_fname'] ?? '';
$a_mname = $data['a_mname'] ?? '';
$a_lname = $data['a_lname'] ?? '';
$a_gender = $data['a_gender'] ?? '';
$a_age = $data['a_age'] ?? '';
$a_historypresentillness = $data['f_historypresentillness'] ?? '';
$a_physician_id = $data['a_physician_id_adm'] ?? '';
$a_bp = $data['f_bp'] ?? '';
$a_rr = $data['f_rr'] ?? '';
$a_cr = $data['f_cr'] ?? '';
$a_temp = $data['f_temp'] ?? '';
$a_wt = $data['f_wt'] ?? '';
$a_pr = $data['f_pr_val'] ?? '';
$a_complaint = $data['a_complaint'] ?? '';
$a_diagnosis = $data['a_diagnosis'] ?? '';
$a_medication = $data['a_medication'] ?? '';

try {
    $stmt = $pdo->prepare("INSERT INTO add_patientfindings
    (f_pr, a_fname, a_mname, a_lname, a_gender, a_age, a_complaint, a_historypresentillness, a_physician_id, a_bp, a_rr, a_cr, a_temp, a_wt, a_pr, a_diagnosis, a_medication, a_date)
    VALUES (:f_pr, :a_fname, :a_mname, :a_lname, :a_gender, :a_age, :a_complaint, :a_historypresentillness, :a_physician_id, :a_bp, :a_rr, :a_cr, :a_temp, :a_wt, :a_pr, :a_diagnosis, :a_medication, NOW())");

    $stmt->execute([
        ':f_pr' => $f_pr,
        ':a_fname' => $a_fname,
        ':a_mname' => $a_mname,
        ':a_lname' => $a_lname,
        ':a_gender' => $a_gender,
        ':a_age' => $a_age,
        ':a_complaint' => $a_complaint,
        ':a_historypresentillness' => $a_historypresentillness,
        ':a_physician_id' => $a_physician_id,
        ':a_bp' => $a_bp,
        ':a_rr' => $a_rr,
        ':a_cr' => $a_cr,
        ':a_temp' => $a_temp,
        ':a_wt' => $a_wt,
        ':a_pr' => $a_pr,
        ':a_diagnosis' => $a_diagnosis,
        ':a_medication' => $a_medication
    ]);

    echo json_encode(['success' => true, 'message' => 'OPD record saved successfully']);
} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>
