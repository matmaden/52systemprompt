const fs = require('fs');
const content = fs.readFileSync('Camnang50systemprompt.md', 'utf-8');
const lines = content.split('\n');
const sections = [];
let inTOC = false;

for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed === 'MỤC LỤC') {
        inTOC = true;
        continue;
    }
    if (inTOC) {
        if (trimmed.startsWith('CHƯƠNG MỞ ĐẦU') && !trimmed.match(/\d+$/)) {
            inTOC = false;
        }
        continue;
    }
    if (trimmed.startsWith('🚀 ')) {
        if (!trimmed.match(/\t\d+$/) && !trimmed.match(/\s+\d+$/)) {
            sections.push(trimmed);
        }
    }
}
console.log('Total 🚀 sections:', sections.length);
console.log('Last 5 sections:', sections.slice(-5));
