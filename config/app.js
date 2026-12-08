const express = require('express');
const path = require('path');
const session = require('express-session');
const passport = require('passport');
const passportLocal = require('passport-local');
let cors = require('cors');
const localStrategy = passportLocal.Strategy;
const flash = require('connect-flash');

const app = express();

app.use(session({
    secret:"Somesecret",
    saveUninitialized:false,
    resave:false
}))

let userModel = require('../models/user');
let User = userModel.User;

app.use(flash());

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
passport.use(User.createStrategy());

app.use(passport.initialize());
app.use(passport.session());

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Angular integration
app.use('/api', require('../routes/api'));
app.use(require('./angular'));

// Routes 
app.use('/', require('../routes/books'));
app.use('/', require('../routes/index'));

module.exports = app;