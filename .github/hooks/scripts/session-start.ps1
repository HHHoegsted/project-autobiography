$ErrorActionPreference = "Stop"

[void][Console]::In.ReadToEnd()

$gitStatus = git status --short --branch 2>&1

if ($LASTEXITCODE -ne 0) {
    $gitStatus = "Git status unavailable: $($gitStatus -join ' ')"
}
else {
    $gitStatus = $gitStatus -join "`n"
}

@{
    additionalContext = @"
Project Autobiography session started.

Repository status:
$gitStatus

Read the current work item and any relevant handover before continuing.

Before making changes, assess whether the current branch belongs to the
work item. If a fresh branch is needed, create one from an up-to-date main
branch. Preserve uncommitted changes and existing work. If they prevent a
safe branch change, report the situation to HH.
"@
} | ConvertTo-Json -Compress