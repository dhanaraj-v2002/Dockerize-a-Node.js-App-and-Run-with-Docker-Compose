const express = require('express');
const mongoose = require('mongoose');

const app = express();

mongoose.connect('mongodb://mongo:27017/test');

app.get('/', (req, res) => {
    res.send('Docker App Running');
});

app.listen(3000, () => {
    console.log('Server started');
});
