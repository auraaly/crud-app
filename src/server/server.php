<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

require_once "config.php";

// ===============================
// 🔹 Fungsi Baca Input JSON
// ===============================
function getInput() {
    return json_decode(file_get_contents("php://input"), true);
}

// ===============================
// 🔹 Routing Berdasarkan Method
// ===============================
$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    // ===========================
    // 🔹 READ DATA (GET)
    // ===========================
    case 'GET':
        if (isset($_GET['id'])) {
            $id = intval($_GET['id']);
            $result = $conn->query("SELECT * FROM users WHERE id = $id");
            $data = $result->fetch_assoc();
            echo json_encode($data);
        } else {
            $result = $conn->query("SELECT * FROM users ORDER BY id DESC");
            $data = [];
            while ($row = $result->fetch_assoc()) {
                $data[] = $row;
            }
            echo json_encode($data);
        }
        break;

    // ===========================
    // 🔹 CREATE DATA (POST)
    // ===========================
    case 'POST':
        $input = getInput();
        $name = $conn->real_escape_string($input['name'] ?? '');
        $email = $conn->real_escape_string($input['email'] ?? '');

        if ($name && $email) {
            $conn->query("INSERT INTO users (name, email) VALUES ('$name', '$email')");
            echo json_encode(["message" => "Data berhasil ditambahkan"]);
        } else {
            echo json_encode(["error" => "Nama dan email wajib diisi"]);
        }
        break;

    // ===========================
    // 🔹 UPDATE DATA (PUT)
    // ===========================
    case 'PUT':
        if (!isset($_GET['id'])) {
            echo json_encode(["error" => "ID wajib disertakan"]);
            break;
        }

        $id = intval($_GET['id']);
        $input = getInput();
        $name = $conn->real_escape_string($input['name'] ?? '');
        $email = $conn->real_escape_string($input['email'] ?? '');

        $conn->query("UPDATE users SET name='$name', email='$email' WHERE id=$id");
        echo json_encode(["message" => "Data berhasil diupdate"]);
        break;

    // ===========================
    // 🔹 DELETE DATA (DELETE)
    // ===========================
    case 'DELETE':
        if (!isset($_GET['id'])) {
            echo json_encode(["error" => "ID wajib disertakan"]);
            break;
        }

        $id = intval($_GET['id']);
        $conn->query("DELETE FROM users WHERE id=$id");
        echo json_encode(["message" => "Data berhasil dihapus"]);
        break;

    // ===========================
    // 🔹 METHOD TIDAK DUKUNG
    // ===========================
    default:
        echo json_encode(["error" => "Metode tidak didukung"]);
        break;
}
?>