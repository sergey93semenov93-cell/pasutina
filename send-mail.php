<?php
declare(strict_types=1);
// Значение подставляется при сборке из .env.local.
const YANDEX_APP_PASSWORD = 'swvmxlpkrfbkgwmt';

ini_set('display_errors', '0');

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status): void
{
    http_response_code($status);
    echo json_encode(['status' => $status === 200 ? 'ok' : 'error']);
    exit;
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, ['https://ninapasutina.ru', 'https://www.ninapasutina.ru', 'https://sergey93semenov93-cell.github.io'], true)
    || preg_match('~^https?://(?:localhost|127\.0\.0\.1)(?::\d+)?$~D', $origin)) {
    header('Vary: Origin');
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Access-Control-Allow-Headers: Content-Type');
    header('Access-Control-Allow-Methods: POST');
}
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405);
}
if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') {
    respond(415);
}
$raw = file_get_contents('php://input', false, null, 0, 2049);
if ($raw === false || strlen($raw) > 2048) {
    respond(413);
}
$data = json_decode($raw, true);
if (!is_array($data)) {
    respond(400);
}
if (($data['website'] ?? '') !== '') {
    respond(200);
}
$name = $data['name'] ?? null;
$phone = $data['phone'] ?? null;
$format = $data['format'] ?? null;
$formats = ['first' => 'Первая встреча', 'personal' => 'Личная консультация', 'couple' => 'Встреча для пары'];
if (!is_string($name) || !preg_match('/\A[^\p{C}\r\n]{1,100}\z/u', $name) || !preg_match('/\S/u', $name)
    || !is_string($phone) || !preg_match('/\A[0-9+ ()-]{10,32}\z/', $phone)
    || !preg_match('/\A\d{10,12}\z/', preg_replace('/\D/', '', $phone))
    || !is_string($format) || !isset($formats[$format]) || ($data['consent'] ?? null) !== true) {
    respond(422);
}
$password = YANDEX_APP_PASSWORD !== '' ? YANDEX_APP_PASSWORD : getenv('YANDEX_SMTP_PASSWORD');
if (!$password && PHP_SAPI !== 'cli-server') {
    // On shared hosting, this file belongs one directory ABOVE public_html.
    $config = dirname(__DIR__) . '/nina-mail.php';
    $password = is_readable($config) ? require $config : null;
}
if (!is_string($password) || $password === '' || !function_exists('curl_init')) {
    respond(503);
}

// Bound mail volume, including concurrent submissions, without storing contact details.
function reserveAttempt(): bool
{
    $file = sys_get_temp_dir() . '/np-mail-' . hash('sha256', __FILE__) . '.json';
    $handle = fopen($file, 'c+');
    if (!$handle || !flock($handle, LOCK_EX)) {
        respond(503);
    }
    try {
        $now = time();
        $state = json_decode(stream_get_contents($handle), true);
        $recent = array_filter(is_array($state) ? $state : [], static function ($attempt) use ($now) {
            return $attempt['time'] > $now - 600;
        });
        $client = hash('sha256', $_SERVER['REMOTE_ADDR'] ?? '');
        $matching = array_filter($recent, static function ($attempt) use ($client) {
            return $attempt['client'] === $client;
        });
        if (count($matching) >= 2 || count($recent) >= 50) {
            return false;
        }
        $recent[] = ['time' => $now, 'client' => $client];
        rewind($handle);
        ftruncate($handle, 0);
        if (fwrite($handle, json_encode(array_values($recent))) === false || !fflush($handle)) {
            respond(503);
        }
        return true;
    } finally {
        fclose($handle);
    }
}
if (!reserveAttempt()) {
    respond(429);
}

$mailbox = 'nina.pasyutina@yandex.ru';
$body = "Имя: " . trim($name) . "\r\nТелефон: " . trim($phone) . "\r\nФормат: " . $formats[$format]
    . "\r\nСогласие на обработку персональных данных отмечено в форме.";
$message = "From: <$mailbox>\r\nTo: <$mailbox>\r\nReply-To: <$mailbox>\r\nDate: " . date(DATE_RFC2822)
    . "\r\nSubject: =?UTF-8?B?" . base64_encode('Заявка на консультацию') . "?="
    . "\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
    . chunk_split(base64_encode($body));
$offset = 0;
$smtp = curl_init('smtps://smtp.yandex.ru:465');
$configured = curl_setopt_array($smtp, [
    CURLOPT_USERNAME => $mailbox, CURLOPT_PASSWORD => $password,
    CURLOPT_MAIL_FROM => "<$mailbox>", CURLOPT_MAIL_RCPT => ["<$mailbox>"],
    CURLOPT_SSL_VERIFYPEER => true, CURLOPT_SSL_VERIFYHOST => 2,
    CURLOPT_UPLOAD => true, CURLOPT_INFILESIZE => strlen($message),
    CURLOPT_READFUNCTION => static function ($handle, $stream, int $length) use ($message, &$offset): string {
        $chunk = substr($message, $offset, $length);
        $offset += strlen($chunk);
        return $chunk;
    },
    CURLOPT_RETURNTRANSFER => true, CURLOPT_CONNECTTIMEOUT => 8, CURLOPT_TIMEOUT => 20,
]);
$sent = $configured && curl_exec($smtp) !== false;
respond($sent ? 200 : 502);
