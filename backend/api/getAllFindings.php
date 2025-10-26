<?php
// getAllFindings.php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require_once("../db_connect.php");

try {
    $sql = "SELECT 
                apf.a_id,
                apf.a_fname,
                apf.a_lname,
                apf.a_historypresentillness,
                apf.a_bp,
                apf.a_rr,
                apf.a_cr,
                apf.a_temp,
                apf.a_wt,
                apf.a_pr,
                apf.a_diagnosis,
                apf.a_medication,
                ph.ph_name AS physician_name,
                apf.a_date
            FROM add_patientfindings apf
            LEFT JOIN physicians ph ON apf.a_physician_id = ph.ph_id
            ORDER BY apf.a_date DESC";

    $stmt = $pdo->query($sql);
    $records = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode(["success" => true, "records" => $records]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false, 
        "message" => "Database query failed",
        "error" => $e->getMessage()
    ]);
}
?>