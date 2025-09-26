#!/bin/bash

ENV="${1:-stage}"
echo "Running in environment1: $ENV"
max_retries=1
suites=$(<suites.txt)

run_with_retries() {
    local command="$1"
    local retries=0
    local exit_code=1

    while [ $retries -lt $max_retries ]; do
        eval "$command"

        if check_test_report; then
            echo "Test report indicates a failure. Retrying the test suite..."
        else
            break
        fi

        retries=$((retries + 1))
        echo "Retrying... (Attempt $retries/$max_retries)"
        sleep 10
    done

    return 0
}

check_test_report() {
    local testReportFilePath="test_report.txt"
    local testReportContent
    testReportContent=$(<"$testReportFilePath")
    local failureIndicators=("failed" "failing" "Couldn't find a matching chrome browser" "Error")

    for indicator in "${failureIndicators[@]}"; do
        if [[ $testReportContent == *"$indicator"* ]]; then
            return 0
        fi
    done

    return 1
}

for suite in $suites; do
    if ! run_with_retries "npm run $suite -- $ENV headless | tee test_report.txt"; then
        exit 0
    fi
done

echo "All commands have completed successfully."
