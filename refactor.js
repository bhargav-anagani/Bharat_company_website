const fs = require('fs');
const path = require('path');

const directoriesToScan = ['app', 'components'];

function getAllFiles(dirPath, arrayOfFiles) {
  files = fs.readdirSync(dirPath);

  arrayOfFiles = arrayOfFiles || [];

  files.forEach(function(file) {
    if (fs.statSync(dirPath + "/" + file).isDirectory()) {
      arrayOfFiles = getAllFiles(dirPath + "/" + file, arrayOfFiles);
    } else {
      if (file.endsWith('.js') || file.endsWith('.jsx')) {
        arrayOfFiles.push(path.join(dirPath, file));
      }
    }
  });

  return arrayOfFiles;
}

const replacements = [
  { search: /\btext-white\b/g, replace: 'text-main' },
  { search: /\btext-slate-400\b/g, replace: 'text-muted' },
  { search: /\btext-slate-300\b/g, replace: 'text-muted' },
  { search: /\btext-slate-500\b/g, replace: 'text-muted' },
  { search: /\bbg-slate-500\/10\b/g, replace: 'bg-muted/10' },
  { search: /\bborder-white\/5\b/g, replace: 'border-border-color' },
  { search: /\bborder-white\/10\b/g, replace: 'border-border-color' },
  { search: /\bborder-white\/20\b/g, replace: 'border-border-color/20' }
];

let files = [];
directoriesToScan.forEach(dir => {
  if (fs.existsSync(dir)) {
    files = files.concat(getAllFiles(dir));
  }
});

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let originalContent = content;

  replacements.forEach(rep => {
    content = content.replace(rep.search, rep.replace);
  });

  if (originalContent !== content) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Refactored: ${file}`);
  }
});

console.log('Refactoring complete.');
