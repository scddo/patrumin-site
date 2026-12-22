<?php
// Place this file directly in public_html. Keep the JSON settings one level above.
declare(strict_types=1);
ini_set('display_errors','0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function finishLog(int $status, array $message): void {
    http_response_code($status);
    echo json_encode($message, JSON_UNESCAPED_SLASHES);
    exit;
}
function logFailure(int $status, string $reason): void {
    finishLog($status, ['ok'=>false,'message'=>$reason]);
}
function callSheet(string $url, ?string $post): array {
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER=>true, CURLOPT_FOLLOWLOCATION=>false,
        CURLOPT_PROTOCOLS=>CURLPROTO_HTTPS, CURLOPT_CONNECTTIMEOUT=>5, CURLOPT_TIMEOUT=>20,
        CURLOPT_SSL_VERIFYPEER=>true, CURLOPT_SSL_VERIFYHOST=>2
    ]);
    if ($post !== null) {
        curl_setopt_array($ch,[CURLOPT_POST=>true,CURLOPT_POSTFIELDS=>$post,
            CURLOPT_HTTPHEADER=>['Content-Type: application/json; charset=utf-8']]);
    }
    $body = curl_exec($ch);
    $code = curl_getinfo($ch,CURLINFO_RESPONSE_CODE);
    $next = curl_getinfo($ch,CURLINFO_REDIRECT_URL);
    curl_close($ch);
    // Apps Script ContentService replies via a single-use Google URL. Use GET, never forward the secret.
    if ($post !== null && in_array($code,[302,303],true) && is_string($next)
        && preg_match('~^https://script\.googleusercontent\.com/~D',$next)) {
        return callSheet($next,null);
    }
    $result = is_string($body) ? json_decode($body,true) : null;
    if ($code !== 200 || !is_array($result) || ($result['ok']??false)!==true) {
        logFailure(502,'Check the Google deployment, permissions, Log headings and private settings.');
    }
    return $result;
}
$method = $_SERVER['REQUEST_METHOD'] ?? '';
$check = $method==='GET' && ($_GET['check']??'')==='1';
if (!$check && $method!=='POST') logFailure(405,'POST required.');
if (!$check) {
    if (($_SERVER['HTTP_X_PATRUMIN_GIPS']??'')!=='1' ||
        stripos($_SERVER['CONTENT_TYPE']??'', 'application/json')!==0) logFailure(400,'Invalid submission.');
    $raw = file_get_contents('php://input',false,null,0,8193);
    if ($raw===false || strlen($raw)>8192) logFailure(400,'Invalid size.');
    $d = json_decode($raw,true);
    if (!is_array($d)) logFailure(400,'Invalid submission.');
    $record = [];
    foreach (['id'=>32,'name'=>640,'email'=>254,'pdf'=>100,'mode'=>8,'lang'=>2,'date'=>24,'consent'=>4800] as $key=>$max) {
        $value = $d[$key]??null;
        if (!is_string($value) || trim($value)==='' || strlen($value)>$max || preg_match('/[\x00-\x1f\x7f]/',$value)) logFailure(400,'Invalid field.');
        $record[$key] = trim($value);
    }
    if (!preg_match('/^[a-f0-9]{32}$/D',$record['id']) ||
        !preg_match('/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/D',$record['date']) ||
        !filter_var($record['email'],FILTER_VALIDATE_EMAIL) ||
        !in_array($record['mode'],['view','download'],true) ||
        !in_array($record['lang'],['en','zh','es','fr','ja'],true) ||
        !preg_match('~^/docs/(dividends-plus|smallcap|allcap|smicro-growth)-composite\.pdf$~D',$record['pdf'])) {
        logFailure(400,'Invalid request.');
    }
}
$configPath = dirname(__DIR__).'/patrumin-gips.json';
$config = json_decode((string)@file_get_contents($configPath),true);
if (!is_array($config) || !is_string($config['url']??null) || !is_string($config['token']??null) ||
    !preg_match('~^https://script\.google\.com/macros/s/[A-Za-z0-9_-]+/exec$~D',$config['url']) ||
    !preg_match('/^[a-f0-9]{64}$/iD',$config['token'])) logFailure(503,'Check patrumin-gips.json in the cPanel home folder.');
if (!function_exists('curl_init')) logFailure(503,'Enable PHP cURL in cPanel.');
$payload = $check ? ['check'=>true] : ['record'=>$record];
$payload['token']=$config['token'];
$result = callSheet($config['url'],json_encode($payload,JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES));
if ($check && ($result['check']??false)===true) finishLog(200,['ok'=>true,'message'=>'Ready']);
if (!$check && ($result['id']??null)===$record['id']) finishLog(200,['ok'=>true,'id'=>$record['id']]);
logFailure(502,'No matching confirmation from Google.');
