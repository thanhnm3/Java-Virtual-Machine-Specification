/**
 * Tạo cấu trúc thư mục example/ mirror từ 3 chương đầu (1, 2, 3).
 * Mỗi thư mục con trong example/ sẽ chứa file README-VI.MD (tạo rỗng với tiêu đề).
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const EXAMPLE_DIR = path.join(ROOT, 'example');
const CHAPTERS = [
  '1.introduction',
  '2.the-structure-of-the-java-virtual-machine',
  '3.compiling-for-the-java-virtual-machine'
];

function getSubdirs(parentPath) {
  if (!fs.existsSync(parentPath)) return [];
  return fs.readdirSync(parentPath, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name)
    .sort();
}

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function titleFromFolderName(folderName) {
  if (folderName === '0-chapter-introduction') return 'Giới thiệu chương';
  const rest = folderName.replace(/^\d+(\.\d+)*\-/, '');
  return rest.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

(() => {
  ensureDir(EXAMPLE_DIR);
  let created = 0;
  for (const chapter of CHAPTERS) {
    const srcChapter = path.join(ROOT, chapter);
    const dstChapter = path.join(EXAMPLE_DIR, chapter);
    if (!fs.existsSync(srcChapter)) continue;
    ensureDir(dstChapter);
    const subdirs = getSubdirs(srcChapter);
    for (const sub of subdirs) {
      const dstSub = path.join(dstChapter, sub);
      ensureDir(dstSub);
      const readmeVi = path.join(dstSub, 'README-VI.MD');
      if (!fs.existsSync(readmeVi)) {
        const title = titleFromFolderName(sub);
        fs.writeFileSync(readmeVi, `# ${title}\n\n`, 'utf8');
        created++;
      }
    }
  }
  console.log('Created example structure. Placeholder README-VI.MD files:', created);
})();
