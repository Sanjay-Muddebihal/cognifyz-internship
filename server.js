const express = require('express');
const path = require('path');
const { body, validationResult } = require('express-validator');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

const users = [
    { id: 1, name: "Alice", role: "Developer" },
    { id: 2, name: "Bob", role: "Designer" },
    { id: 3, name: "Charlie", role: "Manager" }
];

app.get('/', (req, res) => {
    res.render('index', { title: 'Cognifyz Internship', errors: [] });
});

app.post('/submit',
    body('username').isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
    body('email').isEmail().withMessage('Please enter a valid email'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.render('index', { title: 'Cognifyz Internship', errors: errors.array() });
        }
        const { username, email } = req.body;
        res.render('dashboard', { title: 'Dashboard', user: username, email: email });
    }
);

app.get('/api/users', (req, res) => {
    res.json(users);
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
});