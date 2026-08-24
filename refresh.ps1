$dir = "C:\Users\MiniMe\claude\claude_code_cheatsheet"
Set-Location $dir

$prompt = Get-Content (Join-Path $dir "refresh-prompt.md") -Raw
$logPath = Join-Path $dir "refresh-log.txt"
$timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"

Add-Content -Path $logPath -Value "--- run started $timestamp ---"
try {
    & claude -p $prompt --dangerously-skip-permissions 2>&1 | Add-Content -Path $logPath
} catch {
    Add-Content -Path $logPath -Value "ERROR: $_"
}
