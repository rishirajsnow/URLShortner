const Urls=require("../models/url.js");
const shortid=require("shortid");

const handleCreateUrl= async (req,res)=>{
    const {redirectUrl}=req.body;
    let shortUrl=shortid(8);
    let url=await Urls.create({shortUrl,redirectUrl});
    res.send(url);
}

async function handleGetUrls(req,res){
    let urls=await Urls.find({});
    return res.send(urls);
}

async function handleGetUrl(req,res){
    let url=await Urls.findOne({shortUrl:req.params.id});
    return res.redirect(url.redirectUrl);
}


module.exports={handleCreateUrl,handleGetUrls,handleGetUrl}