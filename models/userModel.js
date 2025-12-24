const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    userName:{
        type: String,
        required:[true,"Please enter a user name to proceed"]
    },
    email:{
        type:String,
        required:[true,"Enter the email address "]
    },
    password:{
        type:String,
        required:[true,"Enter a password"]
    }
},{
    timestamps:true
});

module.exports = mongoose.model("User",userSchema);