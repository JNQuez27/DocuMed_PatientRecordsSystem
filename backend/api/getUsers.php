<?php
// getUsers.php
header('Content-Type: application/json');
header("Access-Control-Allow-Origin: *");

include '../db_connect.php';

try {
    // Only select columns that exist in your users table
    $stmt = $pdo->query("SELECT u_id, u_user, u_fname, date_registered FROM users ORDER BY u_id DESC");
    $users = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode(['success' => true, 'users' => $users]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Failed to fetch users',
        'error' => $e->getMessage()
    ]);
}
?>
