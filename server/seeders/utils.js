// server/seeders/utils.js
import path from 'path';
import { fileURLToPath } from 'url';

export const parseNull = (v) =>
v !== undefined && v !== null && String(v).trim() !== '' ? String(v) : null;

//server/data
const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);
export const dataPath = (...p) => path.join(__dirname, '..', 'data', ...p);
