const express = require('express');

const app = express();

const port = 3000;

app.get('/', (req, res) => {
    res.send('HELLO - Gabriela Elizabeth Domiguez Mena 24040091');
});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});