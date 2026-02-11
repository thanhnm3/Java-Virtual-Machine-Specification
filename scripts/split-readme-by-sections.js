/**
 * Tách file README-ENG.MD theo từng phần (1.1, 1.2, 2.1, ...).
 * Mỗi phần nằm trong một thư mục con, tên thư mục = số phần + tên mục lục (ví dụ: 1.1-a-bit-of-history).
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.join(__dirname, '..');

/** Regex: dòng bắt đầu bằng số phần (1.1, 2.3.1, ...) rồi đến dấu chấm và title */
const SECTION_HEADING_REGEX = /^(\d+(?:\.\d+)*)\.\s+(.+)$/;

/**
 * Chuyển title thành tên thư mục: lowercase, thay khoảng trắng và ký tự đặc biệt bằng dấu gạch ngang.
 * @param {string} title - Tiêu đề mục lục
 * @returns {string} - Tên thư mục an toàn
 */
function toFolderName(title) {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80) || 'section';
}

/**
 * Tách nội dung file theo các heading section, trả về mảng { number, title, content }.
 * @param {string} content - Nội dung file README
 * @returns {{ intro: string, sections: Array<{ number: string, title: string, content: string }> }}
 */
function parseSections(content) {
  const lines = content.split(/\r?\n/);
  const sections = [];
  let intro = '';
  let currentNumber = '';
  let currentTitle = '';
  let currentLines = [];

  const flushSection = () => {
    if (currentNumber !== '') {
      sections.push({
        number: currentNumber,
        title: currentTitle,
        content: currentLines.join('\n').trim()
      });
      currentLines = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const match = line.match(SECTION_HEADING_REGEX);
    if (match) {
      flushSection();
      currentNumber = match[1];
      currentTitle = match[2].trim();
      currentLines = [line];
    } else {
      if (currentNumber === '') {
        intro += (intro ? '\n' : '') + line;
      } else {
        currentLines.push(line);
      }
    }
  }
  flushSection();

  return { intro: intro.trim(), sections };
}

/**
 * Lấy danh sách thư mục chapter (1.xxx, 2.xxx, ...).
 */
function getChapterDirs() {
  const entries = fs.readdirSync(ROOT_DIR, { withFileTypes: true });
  return entries
    .filter((e) => e.isDirectory() && /^\d+\./.test(e.name))
    .map((e) => ({ name: e.name, path: path.join(ROOT_DIR, e.name) }))
    .sort((a, b) => {
      const numA = parseInt(a.name, 10);
      const numB = parseInt(b.name, 10);
      return numA - numB;
    });
}

/**
 * Xử lý một chapter: đọc README, tách section, tạo thư mục và file.
 * @param {{ name: string, path: string }} chapter
 */
function processChapter(chapter) {
  const readmePath = path.join(chapter.path, 'README-ENG.MD');
  if (!fs.existsSync(readmePath)) {
    console.warn('Skip (no README-ENG.MD):', chapter.name);
    return;
  }

  const content = fs.readFileSync(readmePath, 'utf8');
  const { intro, sections } = parseSections(content);

  if (intro) {
    const introDirName = '0-chapter-introduction';
    const introDir = path.join(chapter.path, introDirName);
    fs.mkdirSync(introDir, { recursive: true });
    fs.writeFileSync(path.join(introDir, 'README-ENG.MD'), intro, 'utf8');
    console.log('  ', introDirName);
  }

  for (const sec of sections) {
    const folderName = `${sec.number}-${toFolderName(sec.title)}`;
    const sectionDir = path.join(chapter.path, folderName);
    fs.mkdirSync(sectionDir, { recursive: true });
    fs.writeFileSync(path.join(sectionDir, 'README-ENG.MD'), sec.content, 'utf8');
    console.log('  ', folderName);
  }
}

function main() {
  console.log('Splitting README by sections...\n');
  const chapters = getChapterDirs();

  for (const chapter of chapters) {
    console.log('Chapter:', chapter.name);
    processChapter(chapter);
    console.log('');
  }

  console.log('Done.');
}

main();
