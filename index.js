require('dotenv').config();
const express=require("express");
const {connectDB}=require("./connection.js");
const urlRouter=require("./routes/url.js");

const app=express();
app.use(express.json())

//connect DB
connectDB(process.env.URL_DB).then(()=>console.log("Database connected..."))

app.use("/url",urlRouter);

app.get("/",(req,res)=>{
    return res.json({name:"rishi"})
})


app.listen(process.env.PORT,()=>{console.log(`app running on port ${process.env.PORT} `)})