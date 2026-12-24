
const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Welcome to GraphQL API');
});

app.listen(4000, () => {
    console.log('Server running at http://localhost:4000');
});
