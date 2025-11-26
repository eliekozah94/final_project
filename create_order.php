<?php
require 'config.php';

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    echo json_encode(["success" => false, "error" => "Use POST request"]);
    exit;
}

$product_id = $_POST['product_id'] ?? null;
$quantity = $_POST['quantity'] ?? null;
$customer_name = $_POST['customer_name'] ?? null;

if (!$product_id || !$quantity || !$customer_name) {
    echo json_encode(["success" => false, "error" => "Missing fields"]);
    exit;
}

$stmt = $conn->prepare(
    "INSERT INTO orders (product_id, quantity, customer_name) VALUES (?, ?, ?)"
);

$stmt->bind_param("iis", $product_id, $quantity, $customer_name);
$stmt->execute();

echo json_encode([
    "success" => true,
    "message" => "Order created successfully",
    "order_id" => $stmt->insert_id
]);
