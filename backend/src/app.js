const express = require('express');
const session = require('express-session');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

app.use(express.json());

app.use(session({
  secret: 'secret123',
  resave: false,
  saveUninitialized: true
}));

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'peminjaman_alat'
});

db.connect((err) => {
  if (err) {
    console.error('Gagal koneksi ke database:', err);
    return;
  }
  console.log('Database terhubung!');
});

app.use((req, res, next) => {
  req.db = db;
  next();
});

app.use('/api', require('./routes/auth')); //
app.use('/api/admin', require('./routes/admin')); //
app.use('/api/peminjam', require('./routes/peminjam')); //
app.use('/api/petugas', require('./routes/petugas')); //


app.listen(3000, () => {
  console.log('API jalan di http://localhost:3000'); //
});