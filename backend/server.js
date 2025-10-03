const express = require('express');
const bodyParser = require('body-parser');
const auth = require('./auth');

const app = express();
const port = process.env.PORT || 8080;

app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));

// Student Signup
app.post('/student_signup', (req, res) => {
  const { name, email, reg_no, batch, password } = req.body;
  const result = auth.signup(name, email, password, 'student', { reg_no, batch });
  if (result.success) {
    res.send('Student signup successful!');
  } else {
    res.send(result.message);
  }
});

// Teacher Signup
app.post('/teacher_signup', (req, res) => {
  const { name, teacher_id, email, password } = req.body;
  const result = auth.signup(name, email, password, 'teacher', { teacher_id });
  if (result.success) {
    res.send('Teacher signup successful!');
  } else {
    res.send(result.message);
  }
});

// Student Login
app.post('/student_login', (req, res) => {
  const { email, password } = req.body;
  const result = auth.login(email, password);
  if (result.success && result.user.role === 'student') {
    res.send('Student login successful!');
  } else {
    res.send('Invalid credentials or not a student');
  }
});

// Teacher Login
app.post('/teacher_login', (req, res) => {
  const { email, password } = req.body;
  const result = auth.login(email, password);
  if (result.success && result.user.role === 'teacher') {
    res.send('Teacher login successful!');
  } else {
    res.send('Invalid credentials or not a teacher');
  }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`)
});