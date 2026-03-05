
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

let commands = [];

app.get('/api/commands', (req, res) => {
    res.json(commands);
});

app.post('/api/commands', (req, res) => {
    const cmd = req.body;
    commands.push(cmd);
    res.json({status: 'created'});
});

app.listen(3000, () => {
    console.log("Dashboard running on http://localhost:3000");
});
