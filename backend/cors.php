<?php
// cors.php - handles CORS for all API endpoints

// Allow your React dev server
$allowedOrigins = [
    'http://localhost:3001', // your current frontend
    'http://localhost:3003',
    'http://localhost:3000', // optional, if needed
];

// Get the Origin header from the request
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';

if (in_array($origin, $allowedOrigins)) {
    header("Access-Control-Allow-Origin: $origin");
}

// Required headers for AJAX requests
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Credentials: true");

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}
?>
