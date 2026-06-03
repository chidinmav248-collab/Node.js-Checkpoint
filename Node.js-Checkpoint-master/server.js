// server.js
const http = require('http');

const server = http.createServer((req, res) => {
    // Set the response header to tell the browser it's HTML text
    res.setHeader('Content-Type', 'text/html');
    
    // Write the response requested by the instructions
    res.write('<h1>Hello Node!!!!</h1>\n');
    
    // End the response
    res.end();
});

// Make the server listen on port 3000
server.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});