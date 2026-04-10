const fs = require('fs');
const path = require('path');

function walkDir(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat && stat.isDirectory()) {
            if (!filePath.includes('node_modules') && !filePath.includes('.next') && !filePath.includes('.git')) {
                results = results.concat(walkDir(filePath));
            }
        } else {
            results.push(filePath);
        }
    });
    return results;
}

const files = walkDir(process.cwd());
files.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    if (content.includes('[-:|]')) {
        console.log('Found [-:|] in', file);
    }
});
