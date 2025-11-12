const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./jobfinder.db', (err) => {
    if (err) {
        console.error(err.message);
    }
    console.log('Connected to the jobfinder database.');
});

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS categories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS jobs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        company TEXT NOT NULL,
        location TEXT NOT NULL,
        category_id INTEGER,
        FOREIGN KEY (category_id) REFERENCES categories (id)
    )`);

    const categories = ['Writing', 'Marketing', 'Design', 'Development', 'Admin', 'Management', 'Consulting', 'Finance'];
    categories.forEach((category) => {
        db.run(`INSERT INTO categories (name) VALUES (?)`, [category], function(err) {
            if (err) {
                return console.error(err.message);
            }
        });
    });

    const jobs = [
        { title: 'Content Writer', company: 'HubSpot', location: 'Remote', category: 'Writing' },
        { title: 'Marketing Manager', company: 'Nike', location: 'New York', category: 'Marketing' },
        { title: 'UI/UX Designer', company: 'Dropbox', location: 'San Francisco', category: 'Design' },
        { title: 'Software Engineer', company: 'Google', location: 'Mountain View', category: 'Development' },
    ];

    jobs.forEach((job) => {
        db.get(`SELECT id FROM categories WHERE name = ?`, [job.category], (err, row) => {
            if (err) {
                return console.error(err.message);
            }
            db.run(`INSERT INTO jobs (title, company, location, category_id) VALUES (?, ?, ?, ?)`,
                [job.title, job.company, job.location, row.id], function(err) {
                if (err) {
                    return console.error(err.message);
                }
            });
        });
    });
});

module.exports = db;
