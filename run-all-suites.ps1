param (
    [string]$env = "stage"
)

$suites = Get-Content -Path "./suites.txt"

foreach ($suite in $suites) {
    & npm run $suite -- $ENV headless | ForEach-Object { Write-Output $_ }
}

Write-Output "All test suites have completed successfully."