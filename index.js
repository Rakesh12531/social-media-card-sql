import express from 'express';
import {Pool} from 'pg';
import bodyParser from 'body-parser';

const app = express();

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'social-media',
    password: 'Rakesh531',
    port: 5432,
});

app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.use(express.static('public'));

app.get('/', async (req, res) => {
    const result = await pool.query('SELECT * FROM posts ORDER BY created_at DESC');
    res.render('index', { posts: result.rows });
});

app.post('/add', async (req, res) => {
    const { title, content } = req.body;
    await pool.query('INSERT INTO posts (title, content) VALUES ($1, $2)', [title, content]);
    res.redirect('/');
});

app.post('/delete/:id', async (req, res) => {
    const id = req.params.id;
    await pool.query('DELETE FROM posts WHERE id = $1', [id]);
    res.redirect('/');
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
