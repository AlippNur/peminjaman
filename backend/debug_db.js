const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'peminjaman_alat'
});

db.query("SELECT id, username, password, LENGTH(password) as len FROM users WHERE username = 'je'", (err, results) => {
    if (err) {
        console.error(err);
        process.exit(1);
    }
    console.log('User Found:', results);
    db.end();
});
