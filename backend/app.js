const express = require('express');
require('./db');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Employee Intranet Backend Running');
});

app.get('/employees', (req, res) => {
  res.json([
    { name: "Akshay", role: "DevOps Engineer" },
    { name: "John", role: "Developer" }
  ]);
});

app.listen(5000, () => {
  console.log('Backend running on port 5000');
});
