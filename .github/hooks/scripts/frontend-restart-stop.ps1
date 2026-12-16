. (Join-Path $PSScriptRoot "frontend-restart-common.ps1")

$payload = [Console]::In.ReadToEnd() | ConvertFrom-Json

if ($payload.stop_hook_active -eq $true) {
    Write-FrontendHookContext -Message "Frontend restart hook skipped during stop-hook continuation."
    exit 0
}

$projectDirectory = Get-FrontendHookProjectDirectory
$baselinePath = Get-FrontendHookBaselinePath -ProjectDirectory $projectDirectory

if (-not (Test-Path -LiteralPath $baselinePath -PathType Leaf)) {
    Write-FrontendHookContext -Message "Frontend restart hook skipped because no request baseline was found."
    exit 0
}

try {
    $baseline = @(Get-Content -LiteralPath $baselinePath -Raw | ConvertFrom-Json)
    $current = @(Get-RelevantFrontendSnapshot -ProjectDirectory $projectDirectory)
    $baselineJson = $baseline | ConvertTo-Json -Compress
    $currentJson = $current | ConvertTo-Json -Compress

    if ($baselineJson -eq $currentJson) {
        Write-FrontendHookContext -Message "No relevant frontend files changed; frontend restart skipped."
        exit 0
    }

    $composeFile = Join-Path $projectDirectory "compose.yaml"
    if (-not (Test-Path -LiteralPath $composeFile -PathType Leaf)) {
        throw "Compose configuration not found: $composeFile"
    }

    $runningServices = & docker compose -f $composeFile ps --services --filter status=running 2>&1
    if ($LASTEXITCODE -ne 0) {
        throw "Unable to inspect Docker Compose services: $($runningServices -join ' ')"
    }

    if (-not ($runningServices -contains "frontend")) {
        Write-FrontendHookContext -Message "Relevant frontend files changed, but the development frontend is not running; no service was started."
        exit 0
    }

    $restartOutput = & docker compose -f $composeFile restart frontend 2>&1
    if ($LASTEXITCODE -ne 0) {
        throw "Frontend restart failed: $($restartOutput -join ' ')"
    }

    Write-FrontendHookContext -Message "Relevant frontend files changed; restarted the running development frontend service."
}
catch {
    Write-FrontendHookContext -Message "Frontend restart hook failed: $($_.Exception.Message)"
}
finally {
    Remove-Item -LiteralPath $baselinePath -Force -ErrorAction SilentlyContinue
}
