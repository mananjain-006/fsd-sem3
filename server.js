
const http = require('http');

const server = http.createServer((req, res) => {

    if (req.method === 'POST' && req.url === '/submit') {

        let body = '';

        // Receive data from client
        req.on('data', (chunk) => {
            body += chunk.toString();
        });

        // Process received data
        req.on('end', () => {
            console.log("Received Data:", body);

            res.writeHead(200, {
                'Content-Type': 'text/plain'
            });

            res.end('POST request received successfully!');
        });

    }
    else {
        res.writeHead(200, {
            'Content-Type': 'text/plain'
        });

        res.end('Welcome to HTTP Server');
    }

});

server.listen(3000, () => {
    console.log('Server running on port 3000');
});
