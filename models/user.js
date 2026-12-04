let mongoose = require('mongoose');
let passportLocalMongoose = require('passport-local-mongoose').default;

let User = mongoose.Schema({
    username:
    {
        type:String,
        default:"",
        trim:true,
        required:'Username is required'
    },
    password:
    {

    },
    displayName:
    {
        type:String,
        default:"",
        trim:true,
        required:'Display Name is required'
    },
    email:
    {
        type:String,
        default:"",
        trim:true,
        required:'Email is required'
    },
    created:
    {
        type:Date,
        default:Date.now
    },
    updated:
    {
        type:Date,
        default:Date.now
    }
},
{
    Collection:'user'
})

let options = ({MissingPasswordError:'Wrong/Missing password'});
User.plugin(passportLocalMongoose,options);
module.exports.User=mongoose.model('User',User);