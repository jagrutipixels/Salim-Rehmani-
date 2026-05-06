const fs = require('fs');
const path = require('path');

const dir = './src/components';
const walk = (d) => {
  let list = [];
  fs.readdirSync(d).forEach(file => {
    let p = path.join(d, file);
    if (fs.statSync(p).isDirectory()) list = list.concat(walk(p));
    else list.push(p);
  });
  return list;
};

const files = walk(dir);
files.push('./src/App.tsx');
files.push('./src/index.css');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let newContent = content
    .replace(/\bsoft-gold\b/g, 'brand-red')
    .replace(/\bmatte-black\b/g, 'brand-dark')
    .replace(/\bcharcoal\b/g, 'brand-accent-dark')
    .replace(/\bindustrial-grey\b/g, 'brand-navy');
  if (content !== newContent) {
    fs.writeFileSync(file, newContent, 'utf8');
  }
});
