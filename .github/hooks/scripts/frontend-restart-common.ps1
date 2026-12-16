$ErrorActionPreference = "Stop"

function Get-FrontendHookProjectDirectory {
    if ($env:COPILOT_PROJECT_DIR) {
        return [IO.Path]::GetFullPath($env:COPILOT_PROJECT_DIR)
    }

    return (Get-Location).Path
}

function Get-FrontendHookBaselinePath {
    param(
        [Parameter(Mandatory)]
        [string]$ProjectDirectory
    )

    $bytes = [Text.Encoding]::UTF8.GetBytes($ProjectDirectory.ToLowerInvariant())
    $digest = [Security.Cryptography.SHA256]::Create().ComputeHash($bytes)
    $key = ([BitConverter]::ToString($digest) -replace "-", "").Substring(0, 16)
    return Join-Path ([IO.Path]::GetTempPath()) "copilot-frontend-baseline-$key.json"
}

function Get-RelevantFrontendSnapshot {
    param(
        [Parameter(Mandatory)]
        [string]$ProjectDirectory
    )

    $frontendDirectory = Join-Path $ProjectDirectory "frontend"
    if (-not (Test-Path -LiteralPath $frontendDirectory -PathType Container)) {
        throw "Frontend directory not found: $frontendDirectory"
    }

    $excludedDirectoryPattern = '(^|\\)(node_modules|dist|coverage|test-results|playwright-report|\.vite)(\\|$)'
    $excludedExtensionPattern = '\.(map|tsbuildinfo|log)$'

    @(Get-ChildItem -LiteralPath $frontendDirectory -Recurse -File -Force |
        Where-Object {
            $relativePath = [IO.Path]::GetRelativePath($frontendDirectory, $_.FullName)
            $relativePath -notmatch $excludedDirectoryPattern -and
            $_.Extension -notmatch $excludedExtensionPattern
        } |
        ForEach-Object {
            $relativePath = [IO.Path]::GetRelativePath($frontendDirectory, $_.FullName)
            [PSCustomObject]@{
                path = $relativePath.Replace([IO.Path]::DirectorySeparatorChar, "/")
                hash = (Get-FileHash -LiteralPath $_.FullName -Algorithm SHA256).Hash
            }
        } |
        Sort-Object path)
}

function Write-FrontendHookContext {
    param(
        [Parameter(Mandatory)]
        [string]$Message
    )

    @{ additionalContext = $Message } | ConvertTo-Json -Compress
}
