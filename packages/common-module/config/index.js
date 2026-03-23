import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const readJsonIfExists = (fileName, fallback = {}) => {
  const fullPath = path.join(__dirname, fileName);
  if (!fs.existsSync(fullPath)) {
    return fallback;
  }
  const content = fs.readFileSync(fullPath, 'utf8');
  if (!content) {
    return fallback;
  }
  return JSON.parse(content);
};

export const env = process.env.ENV === 'UAT'
  ? readJsonIfExists('env.uat.json', {})
  : readJsonIfExists('env.sit.json', {});
