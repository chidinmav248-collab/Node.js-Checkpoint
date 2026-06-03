// file-system.js
const fs = require('fs');

// 1. Create 'welcome.txt' using writefile
fs.writeFile('welcome.txt', 'Hello Node', (err) => {
    if (err) {
        console.log('Error creating file:', err);
    } else {
        console.log('welcome.txt has been created successfully!');
    }
});

// 2. Read and log data from 'hello.txt'
// Note: Make sure you have created a file named 'hello.txt' in the same folder first!
fs.readFile('hello.txt', 'utf8', (err, data) => {
    if (err) {
        console.log('Error reading file:', err);
    } else {
        console.log('Data from hello.txt:', data);
    }
});