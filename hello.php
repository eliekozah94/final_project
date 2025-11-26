<?php
header("Content-Type: application/json");
$response = [
    "message" => "API is working fine",
    "time" => date("Y-m-d H:i:s")
];

echo json_encode($response);