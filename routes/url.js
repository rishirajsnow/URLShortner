const express=require("express");
const router=express.Router();
const {handleCreateUrl,handleGetUrls,handleGetUrl}=require("../controllers/url.js")

router.post("/",handleCreateUrl)

router.get("/",handleGetUrls)

router.get("/:id",handleGetUrl)


module.exports=router;