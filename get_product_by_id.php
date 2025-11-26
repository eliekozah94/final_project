<?php
require 'config.php';

if (!isset($_GET['id'])) {
    echo json_encode([
        "success" => false,
        "error" => "Missing id parameter"
    ]);
    exit;
}

$id = (int) $_GET['id'];

$sql = "SELECT * FROM products WHERE id = $id";
$result = $conn->query($sql);

if (!$result || $result->num_rows === 0) {
    echo json_encode([
        "success" => false,
        "error" => "Product not found"
    ]);
    exit;
}

$product = $result->fetch_assoc();

echo json_encode([
    "success" => true,
    "data" => $product
]);
