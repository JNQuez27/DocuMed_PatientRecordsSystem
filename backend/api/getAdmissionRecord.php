<?php
// getAdmissionRecord.php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include '../db_connect.php';

$pr_id = isset($_GET['pr_id']) ? intval($_GET['pr_id']) : 0;

if ($pr_id <= 0) {
    echo json_encode([]);
    exit;
}

try {
    $stmt = $pdo->prepare("
        SELECT 
            ad_id,
            ad_wardname,
            ad_date,
            ad_admittedby,
            pr_admission_id,
            ad_physician,
            ad_father,
            ad_mother,
            ad_chargetoaccount,
            ad_relationtopatient,
            ad_address,
            ad_number,
            ad_totalpayment,
            ad_dischargedate,
            ad_complaint,
            ad_completediagnosis,
            ad_medication,
            ad_conditiontodischarge,
            ad_remarks
        FROM admission_record
        WHERE pr_admission_id = :pr_id
        ORDER BY ad_date DESC
    ");
    $stmt->execute([':pr_id' => $pr_id]);
    $admissions = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($admissions);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to fetch admissions', 'message' => $e->getMessage()]);
}
