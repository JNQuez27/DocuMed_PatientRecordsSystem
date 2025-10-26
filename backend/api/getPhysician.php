<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require_once("../db_connect.php");

try {
    // Fetch all physicians
    $sql = "SELECT ph_id AS id, ph_name AS name, ph_fieldofphysician AS field, date_added FROM physicians ORDER BY ph_name ASC";
    $stmt = $pdo->query($sql);
    $physicians = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode([
        "success" => true,
        "physicians" => $physicians
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Failed to fetch physicians",
        "error" => $e->getMessage()
    ]);
}

