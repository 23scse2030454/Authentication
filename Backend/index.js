let mongoose=require('mongoose');
let express=require('express');

require('dotenv').config();
let cors = require('cors');

let app=express();
let Souter=require("./Router.js")
app.use(cors());  // <-- 1. Yeh line add karein

app.use(express.json())

app.use('/api/auth', Souter);
//http://localhost:2000/api/auth/signup

mongoose.connect(process.env.MONGO_URL).then(()=>{
    console.log("ye conect hai ab")
})
.catch((err)=>{
    console.log("ye roor hai yha pr",err)
})

app.listen(2000,()=>{
    console.log("ye  2000 pr chal rha hai yha")
})