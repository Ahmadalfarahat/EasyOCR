const express = require('express');
const cors = require('cors');
const db = require('./database.js');

const app = express();
const port = 3000;

app.use(cors());

app.get('/', (req, res) => {
  res.send('Hello from the Jobfinder backend!');
});

app.get('/api/jobs', (req, res) => {
  const sql = "SELECT j.id, j.title, j.company, j.location, c.name as category FROM jobs j JOIN categories c ON j.category_id = c.id";
  const params = [];
  db.all(sql, params, (err, rows) => {
    if (err) {
      res.status(400).json({"error":err.message});
      return;
    }
    res.json({
      "message":"success",
      "data":rows
    })
  });
});

app.get('/api/categories', (req, res) => {
    const sql = "select * from categories"
    const params = []
    db.all(sql, params, (err, rows) => {
        if (err) {
          res.status(400).json({"error":err.message});
          return;
        }
        res.json({
            "message":"success",
            "data":rows
        })
      });
});


app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
