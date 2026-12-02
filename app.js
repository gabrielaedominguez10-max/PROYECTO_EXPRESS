const express = require('express');

const app = express();

const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('HELLO WORLD - Gabriela Elizabeth Domiguez Mena 24040091');
});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});