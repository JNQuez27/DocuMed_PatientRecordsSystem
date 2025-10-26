<?php
// getFindings.php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require_once("../db_connect.php");

try {
    if (isset($_GET['pr_id']) && intval($_GET['pr_id']) > 0) {
        // Return findings for a specific patient
        $pr_id = intval($_GET['pr_id']);
        $stmt = $pdo->prepare("SELECT * FROM findings WHERE f_pr = ?");
        $stmt->execute([$pr_id]);
    } else {
        // Return all findings
        $stmt = $pdo->query("SELECT * FROM findings");
    }

    $findings = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode(["records" => $findings]); // wrap in "records" for frontend
} catch (Exception $e) {
    echo json_encode([
        "error" => true,
        "message" => $e->getMessage()
    ]);
}
?>
