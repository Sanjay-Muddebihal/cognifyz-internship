const express = require('express');
const path = require('path');
const { body, validationResult } = require('express-validator');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const session = require('express-session');
const axios = require('axios');

const app = express();

// --- TASK 6: Database Connection ---
const MONGO_URI = 'mongodb+srv://sanjaymuddebihal99_db_user:Sanjay@sanjay.scrbwin.mongodb.net/?retryWrites=true&w=majority'; 

mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch(err => console.log('❌ MongoDB Connection Error:', err));

// --- USER SCHEMA ---
const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true },
    password: { type: String, required: true }
});
const User = mongoose.model('User', UserSchema);

// --- APP SETUP ---
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// --- TASK 8: Session Middleware ---
app.use(session({
    secret: 'cognifyz_secret_key',
    resave: false,
    saveUninitialized: true
}));

// --- ROUTES ---

// Home Page (Register Form)
app.get('/', (req, res) => {
    res.render('index', { title: 'Cognifyz Internship', errors: [] });
});

// Register User (Task 2 validation + Task 6 DB)
app.post('/submit',
    body('username').isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
    body('email').isEmail().withMessage('Please enter a valid email'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.render('index', { title: 'Cognifyz Internship', errors: errors.array() });
        }

        try {
            const { username, email, password } = req.body;
            
            // Check if user exists
            let user = await User.findOne({ username });
            if (user) {
                return res.render('index', { title: 'Error', errors: [{ msg: 'Username already exists' }] });
            }

            // Hash password & save
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            user = new User({ username, email, password: hashedPassword });
            await user.save();

            // Log user in
            req.session.user = user;
            res.redirect('/dashboard');

        } catch (err) {
            console.error(err);
            res.send("Server Error");
        }
    }
);

// Dashboard Page (Protected)
app.get('/dashboard', (req, res) => {
    // Task 6: Authorization check
    if (!req.session.user) {
        return res.redirect('/');
    }
    res.render('dashboard', { title: 'Dashboard', user: req.session.user.username });
});

// Logout Route
app.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

// Task 5 API (Now fetching from Database!)
app.get('/api/users', async (req, res) => {
    const users = await User.find().select('-password'); // Hide passwords
    res.json(users);
});

// --- TASK 7: External API Integration ---
app.get('/api/github/:username', async (req, res) => {
    try {
        const response = await axios.get(`https://api.github.com/users/${req.params.username}`);
        res.json({
            name: response.data.name || response.data.login,
            public_repos: response.data.public_repos,
            followers: response.data.followers
        });
    } catch (error) {
        res.status(404).json({ error: 'GitHub user not found' });
    }
});

// Start Server
app.listen(3000, () => {
    console.log(`✅ Server running at http://localhost:3000`);
});