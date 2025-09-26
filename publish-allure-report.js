import { execSync } from 'child_process';
const results = process.env.npm_config_results || './junit-results';
const output  = process.env.npm_config_output  || './allure-report';

console.log(`→ Generating report from "${results}" to "${output}"…`);
execSync(`npx allure generate "${results}" --clean -o "${output}"`, { stdio: 'inherit' });
execSync(`npx allure open "${output}"`, { stdio: 'inherit' });
