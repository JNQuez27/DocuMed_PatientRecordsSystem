<?php
// getPatientFindings.php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require_once("../db_connect.php");

try {
    // Get patient ID from query string
    $pr_id = isset($_GET['pr_id']) ? intval($_GET['pr_id']) : null;

    // If patient ID is provided, fetch only that patient's findings
    if ($pr_id) {
        $sql = "SELECT 
                    apf.a_id,
                    apf.f_pr,
                    su.su_user AS username,
                    apf.a_fname,
                    apf.a_mname,
                    apf.a_lname,
                    apf.a_gender,
                    apf.a_age,
                    apf.a_complaint,
                    apf.a_historypresentillness,
                    apf.a_bp,
                    apf.a_rr,
                    apf.a_cr,
                    apf.a_temp,
                    apf.a_wt,
                    apf.a_pr,
                    apf.a_physicalexam,
                    apf.a_diagnosis,
                    apf.a_medication,
                    ph.ph_name AS physician_name,
                    apf.a_date,
                    apf.log_time
                FROM add_patientfindings apf
                LEFT JOIN standardusers su ON apf.a_user_id = su.su_id
                LEFT JOIN physicians ph ON apf.a_physician_id = ph.ph_id
                WHERE apf.f_pr = ?
                ORDER BY apf.a_date DESC";

        $stmt = $pdo->prepare($sql);
        $stmt->execute([$pr_id]);
        $records = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(["success" => true, "records" => $records]);
    } else {
        // If no patient ID, fetch all findings
        $sql = "SELECT 
                    apf.a_id,
                    apf.a_case_number,
                    su.su_user AS username,
                    apf.a_fname,
                    apf.a_mname,
                    apf.a_lname,
                    apf.a_complaint,
                    apf.a_diagnosis,
                    apf.a_medication,
                    ph.ph_name AS physician_name,
                    apf.a_date,
                    apf.log_time
                FROM add_patientfindings apf
                LEFT JOIN standardusers su ON apf.a_user_id = su.su_id
                LEFT JOIN physicians ph ON apf.a_physician_id = ph.ph_id
                ORDER BY apf.log_time DESC";

        $stmt = $pdo->query($sql);
        $records = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(["success" => true, "records" => $records]);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false, 
        "message" => "Database query failed",
        "error" => $e->getMessage()
    ]);
}
?>
