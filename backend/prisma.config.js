const fs = require('fs');
const path = require('path');

// Leer .env manualmente
const envPath = path.join(__dirname, '.env');
const envContent = fs.readFileSync(envPath, 'utf8');
const envVars = {};

envContent.split('\n').forEach((line) => {
  const match = line.match(/^([^=]+)=(.*)$/);
  if (match) {
    const key = match[1].trim();
    const value = match[2].trim().replace(/^["']|["']$/g, '');
    envVars[key] = value;
  }
});

module.exports = {
  datasources: {
    db: {
      url: envVars.DIRECT_URL || envVars.DATABASE_URL,
    },
  },
};
