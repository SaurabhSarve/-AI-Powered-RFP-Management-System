// backend/src/utils/fileHandler.js
const fs = require('fs');
const path = require('path');

exports.saveAttachment = function(filename, buffer) {
  const folder = path.join(process.cwd(), 'uploads');
  if (!fs.existsSync(folder)) fs.mkdirSync(folder, { recursive: true });
  const safeName = filename.replace(/[^\w.\-() ]/g, '_');
  const filePath = path.join(folder, `${Date.now()}-${safeName}`);
  fs.writeFileSync(filePath, buffer);
  return filePath;
};
