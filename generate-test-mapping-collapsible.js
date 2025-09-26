import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

function extractSuitesFromConfig() {
  try {
    const configContent = fs.readFileSync('wdio.conf.ts', 'utf8');
    const suitesMatch = configContent.match(/suites:\s*{([\s\S]*?)},\s*\/\/ Patterns to exclude/);
    if (!suitesMatch) throw new Error('Could not find suites configuration in wdio.conf.ts');

    const suitesContent = suitesMatch[1];
    const suites = {};
    const suiteMatches = suitesContent.matchAll(/(\w+):\s*\[([\s\S]*?)\],?\s*(?=\w+:|$)/gm);

    for (const match of suiteMatches) {
      const suiteName = match[1];
      const filesContent = match[2];
      const fileMatches = filesContent.matchAll(/'([^']+)'/g);
      const files = [...fileMatches].map(m => m[1]);
      if (files.length > 0) suites[suiteName] = files;
    }

    return suites;
  } catch (err) {
    console.error('❌ Error reading wdio.conf.ts:', err.message);
    return {};
  }
}

function extractTestBlocks(filePath) {
  if (!fs.existsSync(filePath)) {
    console.warn(`⚠️  File not found: ${filePath}`);
    return null;
  }

  const content = fs.readFileSync(filePath, 'utf8');

  const suiteTitleMatch = content.match(/@suiteTitle:\s*(.+)/);
  const suiteTitle = suiteTitleMatch ? suiteTitleMatch[1].trim() : null;

  const describeMatch = content.match(/describe\s*\(\s*['"`]([^'"`]+)['"`]/);
  const describeName = describeMatch ? describeMatch[1] : 'Unknown';

  const itMatches = [...content.matchAll(/it\s*\(\s*['"`]((?:\\.|[^'"`\\])*)['"`]\s*,/g),];

  const itBlocks = itMatches.map(match => match[1].trim());

  return { describe: describeName, itBlocks, suiteTitle };
}

function generateCollapsibleMarkdown(suites) {
  let markdown = '# 🧪 Automated Test Scenarios\n\n';

  for (const [suiteName, files] of Object.entries(suites)) {
    let firstTestBlock = null;

    // Try to find the first valid test block to extract suite title
    for (const file of files) {
      const testBlocks = extractTestBlocks(file);
      if (testBlocks && (testBlocks.suiteTitle || testBlocks.describe)) {
        firstTestBlock = testBlocks;
        break;
      }
    }

    const suiteTitle = firstTestBlock?.suiteTitle || suiteName;

    // Always open the details before writing any file info
    markdown += `<details>\n<summary><strong>📂 Suite: ${suiteTitle}</strong></summary>\n\n`;

    for (const file of files) {
      const fileName = path.basename(file);
      const testBlocks = extractTestBlocks(file);

      markdown += `- 📄 **File**: \`${fileName}\`\n`;

      if (testBlocks) {
        markdown += `  - 🧪 **Describe**: ${testBlocks.describe}\n`;
        if (testBlocks.itBlocks.length > 0) {
          markdown += `  - 🔍 **Scenarios**:\n`;
          for (const test of testBlocks.itBlocks) {
            markdown += `    - ${test}\n`;
          }
        } else {
          markdown += `  - ⚠️ No \`it\` blocks found\n`;
        }
      } else {
        markdown += `  - ❌ File missing or could not be parsed\n`;
      }

      markdown += '\n';
    }

    // Always close the details block
    markdown += '</details>\n\n';
  }

  return markdown;
}


function main() {
  console.log('🔍 Extracting test suite info...');
  const suites = extractSuitesFromConfig();

  if (Object.keys(suites).length === 0) {
    console.error('❌ No suites found.');
    return;
  }

  const newContent = generateCollapsibleMarkdown(suites);
  const outputFile = 'e2e-test-overview.md';
  fs.writeFileSync(outputFile, newContent);
  console.log(`✅ Markdown written to: ${outputFile}`);
}

const __filename = fileURLToPath(import.meta.url);
if (process.argv[1] === __filename) {
  main();
}
