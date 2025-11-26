<?php
require 'config.php';

if (!isset($_GET['product_id'])) {
    echo json_encode([
        "success" => false,
        "error" => "Missing product_id"
    ]);
    exit;
}

$product_id = (int) $_GET['product_id'];

$sql = "SELECT * FROM orders 
        WHERE product_id = $product_id
        ORDER BY created_at DESC
        LIMIT 10";

$result = $conn->query($sql);

$orders = [];

if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $orders[] = $row;
    }
}

echo json_encode([
    "success" => true,
    "data" => $orders
]);
