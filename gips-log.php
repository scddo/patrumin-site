<?php
// Install as public_html/gips-log.php. Keep patrumin-gips.json outside public_html.
ini_set('display_errors','0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, max-age=0');
header('X-Content-Type-Options: nosniff');

$method = $_SERVER['REQUEST_METHOD'] ?? '';
$probe = $method === 'GET' ? ($_GET['check'] ?? '') : '';
$check = $probe === '1' || $probe === 'local';

function finishLog($status,$data) {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_SLASHES);
    exit;
}
function logFailure($status,$message) {
    // Keep diagnostic replies visible on hosts with custom server error pages.
    global $check;
    finishLog($check ? 200 : $status, ['ok'=>false,'message'=>$message]);
}
function callSheet($url,$post) {
    $ch = curl_init($url);
    if (!$ch) logFailure(502,'Could not start cURL.');
    $settings = [
        CURLOPT_RETURNTRANSFER=>true, CURLOPT_FOLLOWLOCATION=>false,
        CURLOPT_CONNECTTIMEOUT=>5, CURLOPT_TIMEOUT=>20,
        CURLOPT_SSL_VERIFYPEER=>true, CURLOPT_SSL_VERIFYHOST=>2
    ];
    if ($post !== null) {
        $settings[CURLOPT_POST]=true;
        $settings[CURLOPT_POSTFIELDS]=$post;
        $settings[CURLOPT_HTTPHEADER]=['Content-Type: application/json; charset=utf-8'];
    }
    if (!curl_setopt_array($ch,$settings)) logFailure(502,'Check cURL settings with the host.');
    $body=curl_exec($ch);
    $code=(int)curl_getinfo($ch,CURLINFO_HTTP_CODE);
    $next=curl_getinfo($ch,CURLINFO_REDIRECT_URL);
    if ($body===false) logFailure(502,'Google connection failed. Check outbound HTTPS with the host. cURL '.curl_errno($ch));
    // Google ContentService redirects its reply. Follow once as GET without the submission or token.
    if ($post!==null && in_array($code,[302,303],true) && is_string($next)
        && preg_match('~^https://script\.googleusercontent\.com/~D',$next)) {
        return callSheet($next,null);
    }
    $result=json_decode($body,true);
    if ($code!==200 || !is_array($result)) {
        logFailure(502,'Check the web app URL and Anyone access. Google HTTP '.$code);
    }
    if (($result['ok']??false)!==true) {
        if (($result['reason']??'')==='settings') logFailure(502,'Reconnect in the Sheet and copy both private settings again.');
        if (($result['reason']??'')==='sheet') logFailure(502,'Check the Log tab, column headings and spreadsheet permissions.');
        logFailure(502,'Google did not confirm the request.');
    }
    return $result;
}
try {
if (!$check && $method!=='POST') logFailure(405,'POST required.');
if (PHP_VERSION_ID < 70400) logFailure(503,'Ask the host for a currently supported version of PHP 8.');
if (!function_exists('curl_init') || !function_exists('curl_exec') || !defined('CURLINFO_REDIRECT_URL')) {
    logFailure(503,'Enable PHP cURL with your host.');
}
if ($probe==='local') finishLog(200,['ok'=>true,'message'=>'PHP ready']);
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
$configPath=dirname(__DIR__).'/patrumin-gips.json';
if (!@is_readable($configPath)) logFailure(503,'Private settings missing or unreadable. Check the file above public_html.');
$text=@file_get_contents($configPath);
$config=json_decode(preg_replace('/^\xEF\xBB\xBF/', '', (string)$text),true);
if (!is_array($config) || !is_string($config['url']??null) || !is_string($config['token']??null) ||
    !preg_match('~^https://script\.google\.com/macros/s/[A-Za-z0-9_-]+/exec$~D',$config['url']) ||
    !preg_match('/^[a-f0-9]{64}$/iD',$config['token'])) logFailure(503,'Invalid private settings. Paste the complete box into patrumin-gips.json.');
$payload = $check ? ['check'=>true] : ['record'=>$record];
$payload['token']=$config['token'];
$result = callSheet($config['url'],json_encode($payload,JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES));
if ($check && ($result['check']??false)===true) finishLog(200,['ok'=>true,'message'=>'Ready']);
if (!$check && ($result['id']??null)===$record['id']) finishLog(200,['ok'=>true,'id'=>$record['id']]);
logFailure(502,'No matching confirmation from Google.');

} catch (Throwable $error) {
    logFailure(500,'Connector error. Check PHP and cURL with your hosting provider.');
}
