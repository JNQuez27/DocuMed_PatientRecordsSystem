<?php
// hashPasswords.php
include 'db_connect.php';

try {
    // Fetch all standard users
    $stmt = $pdo->query("SELECT su_id, su_pass FROM standardusers");
    $users = $stmt->fetchAll(PDO::FETCH_ASSOC);

    foreach ($users as $user) {
        $id = $user['su_id'];
        $plainPass = $user['su_pass'];

        // Skip if already hashed (bcrypt hashes start with $2y$)
        if (substr($plainPass, 0, 4) === '$2y$') {
            continue;
        }

        // Hash the password
        $hashedPass = password_hash($plainPass, PASSWORD_BCRYPT);

        // Update the DB
        $updateStmt = $pdo->prepare("UPDATE standardusers SET su_pass = :pass WHERE su_id = :id");
        $updateStmt->execute([
            ':pass' => $hashedPass,
            ':id' => $id
        ]);

        echo "User ID $id password hashed successfully.\n";
    }

    echo "All passwords updated!";
} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
}
?>
