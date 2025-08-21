const path = require('path');
const fs = require('fs');
const express = require('express');
const { validateRegister, validateLogin } = require('../middleware/validate');
const { requireAuth, redirectIfAuthed } = require('../middleware/requireAuth');

const router = express.Router();
const USERS_FILE = path.join(__dirname, '..', 'db', 'users.json');

function readUsers() {
  try { return JSON.parse(fs.readFileSync(USERS_FILE, 'utf8')); }
  catch { return []; }
}
function writeUsers(u) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(u, null, 2), 'utf8');
}

router.get('/register', redirectIfAuthed, (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'pages', 'register.html'));
});
router.get('/login', redirectIfAuthed, (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'pages', 'login.html') );
});
router.get('/dashboard', requireAuth, (req, res) => {

  res.sendFile(path.join(__dirname, '..', 'pages', 'dashboard.html'));
});

router.post('/register', validateRegister, (req, res) => {
  const users = readUsers();
  if (users.find(u => u.email === req.validated.email)) {
    return res.status(404).send('<p>Email already exists. <a href="/register">Go back</a></p>');
  }
  const newUser = {
    id: Math.random().toString(36).substring(2, 10),
    name: req.validated.name,
    age: req.validated.age,
    email: req.validated.email,
    password: req.validated.password,
    role: req.validated.role, 
  };
  users.push(newUser);
  writeUsers(users);

  req.session.user = { email: newUser.email, name: newUser.name, role: newUser.role };
  return res.redirect('/dashboard');
});

router.post('/login', validateLogin, (req, res) => {
  const users = readUsers();
  const user = users.find(u => u.email === req.validated.email && u.password === req.validated.password);
  if (!user) {
    return res.status(404).send('<p>Invalid credentials. <a href="/login">Go back</a></p>');
  }
  req.session.user = { email: user.email, name: user.name, role: user.role };
  return res.redirect('/dashboard');
});

router.post('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/login'));
});

module.exports = router;

