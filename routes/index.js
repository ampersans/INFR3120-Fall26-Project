let express = require('express');
let router = express.Router();
let apiRouter = express.Router();
const mongoose = require('mongoose');
const passport = require('passport');
let DB = require('../config/db');
let userModel = require('../models/user');
let User = userModel.User;

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', {
     title: 'Book of JTA',
     displayName: req.user ? req.user.displayName:''
    });
});

function session(req) {
    return { authenticated: req.isAuthenticated(), displayName: req.user ? req.user.displayName : '' };
}
apiRouter.get('/session', (req,res) => res.json(session(req)));

/* Login Operation */
router.get('/login',(req,res,next) => {
    if(!req.user)
    {
      res.render('Auth/login',{
          title:'Login',
          message:req.flash('loginMessage'),
          displayName:req.user ? req.user.displayName:''
      })
    }
    else
    {
      return res.redirect('/');
    }
})

function login(req,res,next){
  passport.authenticate('local',(err,user,info)=>{
    if(err) {
      return next(err);
    }
    if(!user)
    {
      if(req.baseUrl === '/api') return res.status(401).json({message:'Authentication Error'});
      req.flash('loginMessage','AuthenticationError');
      return res.redirect('/login');
    }
    req.login(user,(err)=>{
      if(err){
        return next(err);
      }
      if(req.baseUrl === '/api') return res.json(session(req));
      return res.redirect('/login');
    });
  })(req,res,next)
}
router.post('/login',login);
apiRouter.post('/login',login);

/* register */
router.get('/register',(req,res,next) => {
    if(!req.user)
    {
      res.render('Auth/register',{
          title:'Register',
          message:req.flash('registerMessage'),
          displayName:req.user ? req.user.displayName:''
      })
    }
    else
    {
      return res.redirect('/');
    }
})

async function register(req,res,next){
  try {
    let newUser = new User({
      username:req.body.username,
      email:req.body.email,
      displayName:req.body.displayName
    });
    if (![req.body.username, req.body.password, req.body.email, req.body.displayName].every(v => typeof v === 'string' && v.trim())) {
      if(req.baseUrl === '/api') return res.status(400).json({message:'All registration fields are required.'});
      req.flash('registerMessage','All registration fields are required.');
      return res.redirect('/register');
    }
    await User.register(newUser,req.body.password);
    if(req.baseUrl === '/api') return res.status(201).json({message:'Registration Successful'});
    req.flash('registerMessage','Registration Successful');
    return res.redirect('/');
  }
  catch(err) {
    console.log('Error inserting the new User: ',err);
    if(err.name=="UserExistsError")
    {
      if(req.baseUrl === '/api') return res.status(409).json({message:'User already exists'});
      req.flash('registerMessage','User already exists');
    }
    else
    {
      if(req.baseUrl === '/api') return next(err);
      req.flash('registerMessage','Registration Error');
    }
    return res.redirect('/register');
  }
}
router.post('/register',register);
apiRouter.post('/register',register);

/* logout */
function logout(req,res,next){
  req.logout((err)=>{
    if(err)
    {
      return next(err);
    }
    if(req.baseUrl === '/api') return res.json({authenticated:false});
    return res.redirect('/login');
  });
}
router.get('/logout',logout);
apiRouter.post('/logout',logout);

module.exports = router;
module.exports.apiRouter = apiRouter;
