import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const logFilePath = path.join(__dirname, '../../logs/audit.log');

export const auditLogger = (action, userId, details) => {
  const logEntry = {
    timestamp: new Date().toISOString(),
    action,
    userId,
    details,
  };

  fs.appendFile(logFilePath, JSON.stringify(logEntry) + '\n', (err) => {
    if (err) {
      console.error('Failed to write to audit log:', err);
    }
  });
};