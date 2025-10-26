<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require_once("../db_connect.php");

try {
    // Fetch all wards
    $sql = "SELECT w_id AS id, w_name AS name FROM wards ORDER BY w_name ASC";
    $stmt = $pdo->query($sql);
    $wards = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode([
        "success" => true,
        "wards" => $wards
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Failed to fetch wards",
        "error" => $e->getMessage()
    ]);
}

