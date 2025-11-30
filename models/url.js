const mongoose=require("mongoose");

const urlSchema=new mongoose.Schema({
    shortUrl:{
        type:String,
        required:true,
        unique:true
    },
    redirectUrl:{
        type:String,
        required:true
    }
})

const Urls=mongoose.model("url",urlSchema)

module.exports=Urls;