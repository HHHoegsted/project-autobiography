$ErrorActionPreference = "Stop"

$hookInput = [Console]::In.ReadToEnd() | ConvertFrom-Json

if ($hookInput.stop_hook_active -eq $true) {
    @{
        decision = "allow"
    } | ConvertTo-Json -Compress

    exit 0
}

@{
    decision = "block"
    reason = (
        "Before completing this task, use the update-second-brain " +
        "skill at .github/skills/update-second-brain/SKILL.md. " +
        "Assess whether the work produced durable knowledge and " +
        "report the outcome."
    )
} | ConvertTo-Json -Compress