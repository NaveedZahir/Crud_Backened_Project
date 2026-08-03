import express from "express"
const router1=express.Router()
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import prisma from '../prisma/client.js'
import dotenv from "dotenv"
dotenv.config()
router1.post("/register",async (req,res)=>{
    try{
const {user_name,email,password}=req.body
console.log(password)
const data = await prisma.userSchema.findFirst({
    where:{
        OR:[
            {user_name:user_name},
            {email:email}
        ],
    },
    
})
   if(data){
    res.status(400).json({Message:"User record already exist ",data:data})
   }
   const hashpassword= await bcrypt.hash(password,10)
    await prisma.userSchema.create({
    data:{
        user_name:user_name,
        email:email,
        password:hashpassword
    }

   })
   res.status(200).json({Message:"User registered sucessfully"})
    }
    catch(err){
      res.status(500).json({Message:"Some errro occured"})
      console.log(err)
    }
})
router1.post("/login",async (req,res)=>{
    try{
    const {user_name,password}=req.body
    const data=await prisma.userSchema.findFirst({
        where:{
            user_name:user_name
        }
    })
    if(!data) res.status(400).json({Message:"User not found "})
    const isMatch=await bcrypt.compare(password,data.password)
     if(!isMatch) res.status(400).json({Message:"Invalid credentials "})
     const token=jwt.sign(
    {userId:data.Id,user_name:data.user_name},
    process.env.JWT_SECRET,
    {expiresIn:"1h"}
    )
    res.json({token})
}catch(err){
    console.log(err)
    res.status(500).json({message:"error occured "})
}
})
router1.post("/logout",async(req,res)=>{
    res.json({Message:"logout sucessfully"})
})
export default router1