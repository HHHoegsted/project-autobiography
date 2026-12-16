. (Join-Path $PSScriptRoot "frontend-restart-common.ps1")

[void][Console]::In.ReadToEnd()

$projectDirectory = Get-FrontendHookProjectDirectory
$baselinePath = Get-FrontendHookBaselinePath -ProjectDirectory $projectDirectory
$snapshot = Get-RelevantFrontendSnapshot -ProjectDirectory $projectDirectory

$snapshot | ConvertTo-Json -Compress | Set-Content -LiteralPath $baselinePath -Encoding UTF8
Write-FrontendHookContext -Message "Recorded frontend change baseline for this user request."
