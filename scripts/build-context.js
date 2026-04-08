const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
// Explicitly mapping only the active 6 functional pillars (excluding deprecated)
const PILLARS = ['brains', 'tools', 'data', 'ui', 'infra', 'docs'];
const LLMS_FILE = path.join(ROOT_DIR, 'llms.txt');
const LLMS_FULL_FILE = path.join(ROOT_DIR, 'llms-full.txt');

let summaryContext = "# Nirholas Monorepo Context Map\n\nThis is an automated map of the primary 7-Pillar architecture.\n";
let fullContext = "# Nirholas Ecosystem Full Documentation\n\nThis is a consolidated context file for AI assistants (like Cursor/Claude).\n\n";

for (const pillar of PILLARS) {
  const pillarPath = path.join(ROOT_DIR, pillar);
  if (!fs.existsSync(pillarPath)) continue;

  const packages = fs.readdirSync(pillarPath).filter(p => fs.statSync(path.join(pillarPath, p)).isDirectory());
  
  if (packages.length > 0) {
    summaryContext += `\n## Pillar: ${pillar}/\n`;
    fullContext += `\n# PILLAR: ${pillar.toUpperCase()}\n\n---\n`;
  }
  
  for (const pkg of packages) {
    const pkgPath = path.join(pillarPath, pkg);
    
    // Check for README
    const readmePath = path.join(pkgPath, 'README.md');
    // Check for local llms
    const llmsPath = path.join(pkgPath, 'llms.txt');
    
    summaryContext += `- **${pkg}**: Directory module.\n`;
    
    if (fs.existsSync(readmePath)) {
      fullContext += `\n## Module: ${pillar}/${pkg}/README.md\n\n`;
      fullContext += fs.readFileSync(readmePath, 'utf8') + "\n\n";
    }
    
    if (fs.existsSync(llmsPath)) {
      const localLlms = fs.readFileSync(llmsPath, 'utf8');
      fullContext += `\n## Module: ${pillar}/${pkg}/llms.txt (Specific Context)\n\n`;
      fullContext += localLlms + "\n\n";
    }
  }
}

fs.writeFileSync(LLMS_FILE, summaryContext);
fs.writeFileSync(LLMS_FULL_FILE, fullContext);
console.log("✅ Instruction-as-Value successfully compiled: llms.txt & llms-full.txt");
