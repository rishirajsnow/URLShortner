const mongoose=require("mongoose");

function connectDB(url_db){
    return mongoose.connect(url_db)
}

module.exports={connectDB}