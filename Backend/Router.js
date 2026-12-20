let express=require('express');
let mongoose=require('mongoose');

let Router=express.Router()
let {signup ,login}= require("./controll.js")


Router.post("/signup",signup)
Router.post("/login",login)

let Souter=Router;
module.exports=Souter;