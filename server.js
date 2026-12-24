
const http = require('http');

const server = http.createServer((req, res) => {

    // GET request
    if (req.method === 'GET' && req.url === '/') {

        res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        res.end(JSON.stringify({
            message: 'Welcome to FSD HTTP Server',
            method: 'GET'
        }));

    }

    // POST request
    else if (req.method === 'POST' && req.url === '/submit') {

        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {

            console.log('Received Data:', body);

            res.writeHead(201, {
                'Content-Type': 'application/json'
            });

            res.end(JSON.stringify({
                message: 'Data submitted successfully',
                receivedData: body
            }));

        });

    }

    // Invalid route
    else {

        res.writeHead(404, {
            'Content-Type': 'application/json'
        });

        res.end(JSON.stringify({
            error: 'Route not found'
        }));

    }

});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
