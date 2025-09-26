#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-unused-vars */

import fs from 'fs';
import path from 'path';

/**
 * Extract suites configuration from wdio.conf.ts
 */
function extractSuitesFromConfig() {
  try {
    const configContent = fs.readFileSync('wdio.conf.ts', 'utf8');
    
    // Find the suites object in the config
    const suitesMatch = configContent.match(/suites:\s*{([\s\S]*?)},\s*\/\/ Patterns to exclude/);
    if (!suitesMatch) {
      throw new Error('Could not find suites configuration in wdio.conf.ts');
    }
    
    const suitesContent = suitesMatch[1];
    const suites = {};
    
    // Parse each suite entry - improved regex to handle multiline arrays
    const suiteMatches = suitesContent.matchAll(/(\w+):\s*\[([\s\S]*?)\],?\s*(?=\w+:|$)/gm);
    
    for (const match of suiteMatches) {
      const suiteName = match[1];
      const filesContent = match[2];
      
      // Extract file paths from the array
      const fileMatches = filesContent.matchAll(/'([^']+)'/g);
      const files = [];
      
      for (const fileMatch of fileMatches) {
        files.push(fileMatch[1]);
      }
      
      if (files.length > 0) {
        suites[suiteName] = files;
      }
    }
    
    return suites;
  } catch (error) {
    console.error('Error reading wdio.conf.ts:', error.message);
    return {};
  }
}

/**
 * Extract describe and it blocks from a test file
 */
function extractTestBlocks(filePath) {
  try {
    if (!fs.existsSync(filePath)) {
      console.warn(`File not found: ${filePath}`);
      return null;
    }
    
    const content = fs.readFileSync(filePath, 'utf8');
    
    // Extract describe block name
    const describeMatch = content.match(/describe\s*\(\s*['"`]([^'"`]+)['"`]/);
    const describeName = describeMatch ? describeMatch[1] : 'Unknown';
    
    // Extract all it block names - capture everything between quotes on the same line
    const itMatches = content.matchAll(/it\s*\(\s*['"`]([^'"`\n\r]*?)['"`]\s*,/g);
    const itBlocks = [];
    
    for (const match of itMatches) {
      itBlocks.push(match[1].trim());
    }
    
    return {
      describe: describeName,
      itBlocks: itBlocks
    };
  } catch (error) {
    console.error(`Error reading file ${filePath}:`, error.message);
    return null;
  }
}

/**
 * Break long text into multiple lines for better display
 */
function breakLongText(text, maxLength) {
  if (text.length <= maxLength) return text;
  
  // Break at camelCase boundaries for better readability
  return breakCamelCase(text, maxLength);
}

/**
 * Break camelCase text at logical boundaries, keeping file extensions intact
 */
function breakCamelCase(text, maxLength) {
  if (text.length <= maxLength) return text;
  
  // Find camelCase boundaries (lowercase followed by uppercase)
  const parts = text.split(/(?=[A-Z])/);
  let result = '';
  let currentLine = '';
  
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    
    // If adding this part would exceed the line length, start a new line
    if (currentLine.length + part.length > maxLength && currentLine.length > 0) {
      result += (result ? '<br>' : '') + currentLine;
      currentLine = part;
    } else {
      currentLine += part;
    }
  }
  
  // Add the last line
  if (currentLine) {
    result += (result ? '<br>' : '') + currentLine;
  }
  
  return result || text;
}

/**
 * Break text using simple word wrapping
 */
function breakWithWordWrap(text, maxLength) {
  if (text.length <= maxLength) return text;
  
  const words = text.split(' ');
  let result = '';
  let currentLine = '';
  
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    
    // If adding this word would exceed the line length, start a new line
    if (currentLine.length + word.length + 1 > maxLength && currentLine.length > 0) {
      result += (result ? '<br>' : '') + currentLine.trim();
      currentLine = word;
    } else {
      currentLine += (currentLine ? ' ' : '') + word;
    }
  }
  
  // Add the last line
  if (currentLine) {
    result += (result ? '<br>' : '') + currentLine.trim();
  }
  
  return result || text;
}

/**
 * Break text in half for simple division
 */
function breakInHalf(text, maxLength) {
  if (text.length <= maxLength) return text;
  
  // Find the middle point
  const halfPoint = Math.floor(text.length / 2);
  
  // Split at the middle point
  const firstHalf = text.substring(0, halfPoint);
  const secondHalf = text.substring(halfPoint);
  
  return `${firstHalf}<br>${secondHalf}`;
}

/**
 * Generate markdown table content with fixed column widths
 */
function generateMarkdownTable(suites) {
  let markdown = '# Test Mapping\n\n';
  markdown += '<table>\n';
  markdown += '<thead>\n';
  markdown += '<tr>\n';
  markdown += '<th width="120">Suite Name</th>\n';
  markdown += '<th width="180">File Name</th>\n';
  markdown += '<th width="200">Describe Block</th>\n';
  markdown += '<th>It Blocks</th>\n';
  markdown += '</tr>\n';
  markdown += '</thead>\n';
  markdown += '<tbody>\n';
  
  for (const [suiteName, files] of Object.entries(suites)) {
    for (const file of files) {
      // Clean up file path (remove ./ prefix if present)
      const cleanFilePath = file.replace(/^\.\//, '');
      const fileName = path.basename(file);
      
      const testBlocks = extractTestBlocks(file);
      
      if (testBlocks) {
        const itBlocksList = testBlocks.itBlocks.length > 0 
          ? testBlocks.itBlocks.map(block => `• ${block}`).join('<br>')
          : 'No it blocks found';
        
        // Break long names into multiple lines for better readability
        const brokenSuiteName = breakInHalf(suiteName, 15);
        const brokenFileName = breakLongText(fileName, 25);
        
        markdown += '<tr>\n';
        markdown += `<td>${brokenSuiteName}</td>\n`;
        markdown += `<td>${brokenFileName}</td>\n`;
        markdown += `<td>${testBlocks.describe}</td>\n`;
        markdown += `<td>${itBlocksList}</td>\n`;
        markdown += '</tr>\n';
      } else {
        const brokenSuiteName = breakInHalf(suiteName, 10);
        const brokenFileName = breakLongText(fileName, 25);
        
        markdown += '<tr>\n';
        markdown += `<td>${brokenSuiteName}</td>\n`;
        markdown += `<td>${brokenFileName}</td>\n`;
        markdown += `<td>File not found</td>\n`;
        markdown += `<td>-</td>\n`;
        markdown += '</tr>\n';
      }
    }
  }
  
  markdown += '</tbody>\n';
  markdown += '</table>\n';
  
  return markdown;
}

/**
 * Compare current mapping with existing mapping to find changes
 */
function findChanges(existingContent, newContent) {
  const existingLines = existingContent.split('\n').filter(line => line.trim().startsWith('<tr>') || line.startsWith('|') && !line.includes('Suite Name'));
  const newLines = newContent.split('\n').filter(line => line.trim().startsWith('<tr>') || line.startsWith('|') && !line.includes('Suite Name'));
  
  const changes = {
    added: [],
    modified: [],
    removed: []
  };
  
  // Simple comparison - in a real implementation you might want more sophisticated diff logic
  newLines.forEach(newLine => {
    if (!existingLines.includes(newLine)) {
      changes.added.push(newLine);
    }
  });
  
  existingLines.forEach(existingLine => {
    if (!newLines.includes(existingLine)) {
      changes.removed.push(existingLine);
    }
  });
  
  return changes;
}

/**
 * Main execution
 */
function main() {
  console.log('🔍 Extracting suites from wdio.conf.ts...');
  const suites = extractSuitesFromConfig();
  
  if (Object.keys(suites).length === 0) {
    console.error('❌ No suites found in configuration');
    return;
  }
  
  console.log(`✅ Found ${Object.keys(suites).length} suites`);
  
  console.log('📝 Analyzing test files...');
  const newContent = generateMarkdownTable(suites);
  
  // Check if mapping file exists and compare
  let existingContent = '';
  if (fs.existsSync('test-mapping.md')) {
    existingContent = fs.readFileSync('test-mapping.md', 'utf8');
    
    const changes = findChanges(existingContent, newContent);
    if (changes.added.length > 0 || changes.removed.length > 0) {
      console.log('🔄 Changes detected:');
      if (changes.added.length > 0) {
        console.log(`  📋 Added ${changes.added.length} entries`);
      }
      if (changes.removed.length > 0) {
        console.log(`  🗑️  Removed ${changes.removed.length} entries`);
      }
    } else {
      console.log('✅ No changes detected');
    }
  }
  
  // Write the updated mapping
  fs.writeFileSync('test-mapping.md', newContent);
  console.log('✅ test-mapping.md updated successfully!');
  
  // Summary
  const totalFiles = Object.values(suites).flat().length;
  const totalSuites = Object.keys(suites).length;
  console.log(`\n📊 Summary:`);
  console.log(`   Suites: ${totalSuites}`);
  console.log(`   Files: ${totalFiles}`);
}

// Run the script
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);

if (process.argv[1] === __filename) {
  main();
}

export { extractSuitesFromConfig, extractTestBlocks, generateMarkdownTable, breakLongText, breakWithWordWrap, breakInHalf }; 