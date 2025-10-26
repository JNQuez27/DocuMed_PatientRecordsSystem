<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Credentials: true");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

header('Content-Type: application/json');

// Include PDO connection
include '../db_connect.php';

// Get JSON input
$data = json_decode(file_get_contents('php://input'), true);

if (!$data || empty($data['pr_admission_id'])) {
    echo json_encode(['success' => false, 'message' => 'pr_admission_id is required']);
    exit;
}

// Map fields
$pr_admission_id        = $data['pr_admission_id'];
$ad_wardname            = $data['ward'] ?? '';
$ad_admittedby          = $data['admittedBy'] ?? '';
$ad_physician           = $data['physician'] ?? '';
$ad_father              = $data['father'] ?? '';
$ad_mother              = $data['mother'] ?? '';
$ad_chargetoaccount     = $data['chargeAccount'] ?? '';
$ad_relationtopatient   = $data['relation'] ?? '';
$ad_address             = $data['address'] ?? '';
$ad_number              = $data['number'] ?? '';
$ad_totalpayment        = $data['totalPayment'] ?? '';
$ad_date                = date('Y-m-d');
$ad_dischargedate       = '';
$ad_complaint           = '';
$ad_completediagnosis   = '';
$ad_medication          = '';
$ad_conditiontodischarge= '';
$ad_remarks             = '';

// Prepare SQL (for admission_record table)
$sql = "INSERT INTO admission_record
(ad_wardname, ad_date, ad_admittedby, pr_admission_id, ad_physician, ad_father, ad_mother,
 ad_chargetoaccount, ad_relationtopatient, ad_address, ad_number, ad_totalpayment,
 ad_dischargedate, ad_complaint, ad_completediagnosis, ad_medication, ad_conditiontodischarge, ad_remarks)
VALUES (:ad_wardname, :ad_date, :ad_admittedby, :pr_admission_id, :ad_physician, :ad_father, :ad_mother,
 :ad_chargetoaccount, :ad_relationtopatient, :ad_address, :ad_number, :ad_totalpayment,
 :ad_dischargedate, :ad_complaint, :ad_completediagnosis, :ad_medication, :ad_conditiontodischarge, :ad_remarks)";

try {
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':ad_wardname' => $ad_wardname,
        ':ad_date' => $ad_date,
        ':ad_admittedby' => $ad_admittedby,
        ':pr_admission_id' => $pr_admission_id,
        ':ad_physician' => $ad_physician,
        ':ad_father' => $ad_father,
        ':ad_mother' => $ad_mother,
        ':ad_chargetoaccount' => $ad_chargetoaccount,
        ':ad_relationtopatient' => $ad_relationtopatient,
        ':ad_address' => $ad_address,
        ':ad_number' => $ad_number,
        ':ad_totalpayment' => $ad_totalpayment,
        ':ad_dischargedate' => $ad_dischargedate,
        ':ad_complaint' => $ad_complaint,
        ':ad_completediagnosis' => $ad_completediagnosis,
        ':ad_medication' => $ad_medication,
        ':ad_conditiontodischarge' => $ad_conditiontodischarge,
        ':ad_remarks' => $ad_remarks
    ]);

    echo json_encode([
        'success' => true,
        'admission_id' => $pdo->lastInsertId()
    ]);
} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>
