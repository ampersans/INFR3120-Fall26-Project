const express = require('express');
const router = express.Router();
const apiRouter = express.Router();
const mongoose = require('mongoose');
const passport = require('passport');
let DB = require('../config/db');

// connect my router with my model
let Book = require('../models/Book');
function requireAuth(req,res,next)
{
    if(!req.isAuthenticated())
    {
        if(req.baseUrl === '/api') return res.status(401).json({message:'Please login.'});
        return res.redirect('/login');
    }
    next();
}

/* Read Operation */
async function listBooks(req,res,next) {
    try {
        const Books = await Book.find();
        if(req.baseUrl === '/api') return res.json(Books);
        res.render('Books/table',{
            title:'Books',
            displayName: req.user ? req.user.displayName:'',
            Books:Books
        })
    }
    catch (err){
        console.log(err);
        if(req.baseUrl === '/api') return next(err);
        res.render('Books/table',{
            error:'Error on Server'
        })
    }
}
router.get('/',listBooks);
apiRouter.get('/books',listBooks);

/* Create Operation - GET*/
router.get('/add',requireAuth, async(req,res,next)=>{
    try {
        res.render('Books/add', {
            title: 'Add book to Database',
            displayName: req.user ? req.user.displayName:''
        })
    }
    catch (err){
        console.log(err);
        res.render('Books/table',{
            error:'Error on Server'
        })
    }
});

function bookData(body) {
    const data = {
        title:body.title,
        author:body.author,
        isbn:body.isbn,
        genre:body.genre,
        copies:body.copies,
        status:body.status
    };
    if(body.createdAt) data.createdAt = body.createdAt;
    return data;
}

/* Create Operation - POST*/
async function addBook(req,res,next) {
    try {
        let newBook = Book(bookData(req.body));
        const savedBook = await Book.create(newBook);
        if(req.baseUrl === '/api') return res.status(201).json(savedBook);
        res.redirect('/');
    }
    catch (err) {
        console.log(err);
        if(req.baseUrl === '/api') return next(err);
        res.render('Books/table',{
            error:'Error on Server'
        })
    }
}
router.post('/add',requireAuth,addBook);
apiRouter.post('/books',requireAuth,addBook);

/* Update Operation - GET*/
async function getBook(req,res,next) {
    try {
        const id = req.params.id;
        const dataToEdit = await Book.findById(id);
        if(!dataToEdit) {
            if(req.baseUrl === '/api') return res.status(404).json({message:'Book not found.'});
            return res.status(404).send('Book not found.');
        }
        if(req.baseUrl === '/api') return res.json(dataToEdit);
        res.render('Books/edit', {
            title:'Edit book data',
            displayName: req.user ? req.user.displayName:'',
            Book: dataToEdit
        })
    }
    catch (err){
        console.error(err);
        next(err);
    }
}
router.get('/edit/:id',requireAuth,getBook);
apiRouter.get('/books/:id',requireAuth,getBook);

/* Update Operation - POST*/
async function editBook(req,res,next) {
    try {
        let id = req.params.id;
        const updateData = bookData(req.body);
        const updatedBook = await Book.findByIdAndUpdate(id,updateData,{new:true,runValidators:true});
        if(!updatedBook) {
            if(req.baseUrl === '/api') return res.status(404).json({message:'Book not found.'});
            return res.status(404).send('Book not found.');
        }
        if(req.baseUrl === '/api') return res.json(updatedBook);
        res.redirect('/');
    }
    catch (err) {
        console.error(err);
        if(req.baseUrl === '/api') return next(err);
        res.render('Books/table',{
            error:'Error on Server'
        })
    }
}
router.post('/edit/:id',requireAuth,editBook);
apiRouter.put('/books/:id',requireAuth,editBook);

/* Delete Operation */
async function deleteBook(req,res,next) {
    try {
        const id = req.params.id;
        const result = await Book.deleteOne({_id:id});
        if(!result.deletedCount) {
            if(req.baseUrl === '/api') return res.status(404).json({message:'Book not found.'});
            return res.status(404).send('Book not found.');
        }
        if(req.baseUrl === '/api') return res.json({message:'Book deleted.'});
        res.redirect('/');
    }
    catch (err) {
        console.error(err);
        next(err);
    }
}
router.get('/delete/:id',requireAuth,deleteBook);
apiRouter.delete('/books/:id',requireAuth,deleteBook);

module.exports = router;
module.exports.apiRouter = apiRouter;
