
const http = require('http');

const server = http.createServer((req, res) => {

    console.log("Request:", req.method, req.url);

    // Home route
    if (req.url === '/') {
        res.writeHead(200, {
            'Content-Type': 'text/html',
            'X-Powered-By': 'Node.js'
        });

        res.end('<h1>Welcome to Home Page</h1>');
    }

    // About route
    else if (req.url === '/about') {
        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        res.end('<h1>About Us</h1><p>FSD Project</p>');
    }

    // Contact route
    else if (req.url === '/contact') {
        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        res.end('<h1>Contact Us</h1><p>Contact: student@example.com</p>');
    }

    // 404 route
    else {
        res.writeHead(404, {
            'Content-Type': 'text/html'
        });

        res.end('<h1>404 - Page Not Found</h1>');
    }

});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});
