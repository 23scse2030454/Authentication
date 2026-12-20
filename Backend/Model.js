let express=require("express");
let mongoose=require("mongoose");

let Enquirinsert=new mongoose.Schema({
    name:
    {
        type:String,
        required:true
    },
    email:
    {
        type:String,
        required:true

    },
    password:
    {
        type:String,
        required:true
    },
})

module.exports=mongoose.model('User',Enquirinsert);