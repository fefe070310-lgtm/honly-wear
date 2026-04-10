const Database = require('better-sqlite3');
try {
    const db = new Database('prisma/dev.db', { verbose: console.log });
    const row = db.prepare('SELECT 1').get();
    console.log('Success:', row);
} catch (err) {
    console.error('Failed to open database:', err);
}
