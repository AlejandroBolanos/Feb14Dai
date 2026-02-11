<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$dataFile = __DIR__ . '/data/love-data.json';
$dataDir = __DIR__ . '/data';

if (!is_dir($dataDir)) {
    mkdir($dataDir, 0755, true);
}

$defaultData = [
    'notes' => [],
    'moments' => [],
    'reminders' => [],
    'settings' => [
        'relationshipStartDate' => '2024-03-09',
        'partnerName' => 'Dai',
        'theme' => 'romantic',
        'visitCount' => 0
    ]
];

function readData($file, $default) {
    if (!file_exists($file)) {
        file_put_contents($file, json_encode($default, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
        return $default;
    }
    $content = file_get_contents($file);
    $data = json_decode($content, true);
    if ($data === null) {
        return $default;
    }
    return $data;
}

function writeData($file, $data) {
    $json = json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    $result = file_put_contents($file, $json, LOCK_EX);
    return $result !== false;
}

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $data = readData($dataFile, $defaultData);
    // Incrementar contador de visitas
    if (!isset($data['settings']['visitCount'])) {
        $data['settings']['visitCount'] = 0;
    }
    $data['settings']['visitCount']++;
    writeData($dataFile, $data);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

if ($method === 'POST') {
    $input = file_get_contents('php://input');
    $newData = json_decode($input, true);

    if ($newData === null) {
        http_response_code(400);
        echo json_encode(['error' => 'Datos JSON inválidos']);
        exit;
    }

    // Validar estructura básica
    $requiredKeys = ['notes', 'moments', 'reminders', 'settings'];
    foreach ($requiredKeys as $key) {
        if (!isset($newData[$key])) {
            $currentData = readData($dataFile, $defaultData);
            $newData[$key] = $currentData[$key] ?? $defaultData[$key];
        }
    }

    if (writeData($dataFile, $newData)) {
        echo json_encode(['success' => true, 'message' => 'Datos guardados correctamente']);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Error al guardar los datos']);
    }
    exit;
}

http_response_code(405);
echo json_encode(['error' => 'Método no permitido']);
