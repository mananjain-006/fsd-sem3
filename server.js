
const http = require('http');

const server = http.createServer((req, res) => {

    // Display request information
    console.log("Request Method:", req.method);
    console.log("Request URL:", req.url);

    // Set response headers
    res.writeHead(200, {
        'Content-Type': 'text/html',
        'Server': 'Node.js'
    });

    // Send response
    res.end(`
        <h1>Hello World</h1>
        <p>Welcome to Node.js HTTP Server</p>
        <p>Method: ${req.method}</p>
        <p>URL: ${req.url}</p>
    `);
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
