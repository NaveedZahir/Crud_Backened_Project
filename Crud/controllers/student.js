import { json } from "express"
import prisma from '../prisma/client.js'
import fs from "fs"
import path from "path"

export const read_all_student =async (req,res)=>{
    try{
     const page=Number(req.query.page)||1
     const limit=Number(req.query.limit)||3
     const skip=(page-1)*limit 


     const data=await prisma.Student.findMany({
        skip:skip,
        take:limit,
        orderBy:{
            Id:"asc"
        },
       

     })
      const total = await prisma.Student.count();
     res.json(data)
    }catch(err){
     res.status(500).json({Message:err.message,error:err})
    }
}
export const read_one=async (req,res)=>{
    try{
     const id=Number(req.params.id);
     const data=await prisma.Student.findFirst({
        where:{
            Id:id 
        }
     })
     if(!data) res.status(404).json({Message:"No student found"})
     res.json(data)
    }catch(err){
     res.status(500).json({Message:err.message})
    }
}
export const create_data=async (req,res)=>{
    try{
        await prisma.Student.create({

           data:{
            
            first_name:req.body.first_name,
            last_name:req.body.last_name,
            email:req.body.email,
            phone:req.body.phone ,
            gender:req.body.gender,
            profile_pic:req.file.filename
            
            
           }

        })
        res.status(200).json({message:"New student added sucessfully "})
    }
   catch (err) {
    console.log(err);
    res.status(500).json({message:"Some error found "})
}
}
export const delete_std= async (req,res)=>{
    try{
        const id =Number(req.params.id);
       const deleted= await prisma.Student.delete({
            where:{
                Id:id
            }
        })
        if(deleted.profile_pic){
             const filepath =path.join("./uploads",deleted.profile_pic)
             fs.unlink(filepath,(err)=>{
                if(err){
                    console.log(err)
                }
             })
        }
        res.status(200).json({message:"Record deleted sucessfully"})
    }catch(err){
        res.status(500).json({message:"Some error found "})
    }
}
export const update_std=async(req,res)=>{
    try{
        const existing=await prisma.Student.findUnique({
            where:{
                Id:Number(req.params.id)
            }
        })
        if(!existing){
            if(req.file){
                const filepath=path.join("./uploads",req.file.filename);
                fs.unlink(filepath,(err)=>{
                console.log(err)
            })
            }
            return res.status(404).json({"message":"No student found "})
        }
        // chekcing does user has upload any file to update 
    if(req.file){
        // if there is an image existing we need to delete it and updat wwith new image 
        if(existing.profile_pic){
            const oldpath =path.join("./uploads",existing.profile_pic)
            fs.unlink(oldpath,(err)=>{
                console.log(err)
            })

        }
        req.body.profile_pic=req.file.filename;
    
    }
     const updated=  await prisma.Student.update({
        where:{
            Id:Number(req.params.id) 
        },
        data:req.body
       })
       res.status(200).json({message:"Data updated sucessfully"})
    }
    catch(err){
        res.status(500).json({message:"Some error found "})
    }
}

export const search=async(req,res)=>{
      let name =req.params.name
      name=name[0].toUpperCase()+name.slice(1)

    const data=await prisma.Student.findMany({
         where:{
            OR:[
                {first_name:{contains:name}},
                {last_name:{contains:name}}
            ]
         }
    })
    if(data){
        res.json(data)
    }
   else{
     res.json({message:"No related record found "})
   }
}
