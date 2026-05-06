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
    .replace(/bg-brand-red(\/\d+)?/g, 'bg-white$1')
    .replace(/text-brand-red(\/\d+)?/g, 'text-white$1')
    .replace(/border-brand-red(\/\d+)?/g, 'border-white$1')
    .replace(/ring-brand-red(\/\d+)?/g, 'ring-white$1')
    .replace(/bg-brand-accent-dark/g, 'bg-[#111]')
    .replace(/bg-brand-dark/g, 'bg-[#000]')
    .replace(/bg-brand-navy/g, 'bg-[#0a0a0a]')
    .replace(/text-steel-silver/g, 'text-white/60')
    .replace(/selection:bg-brand-red/g, 'selection:bg-white')
    .replace(/selection:text-brand-dark/g, 'selection:text-black');
  if (content !== newContent) {
    fs.writeFileSync(file, newContent, 'utf8');
  }
});
