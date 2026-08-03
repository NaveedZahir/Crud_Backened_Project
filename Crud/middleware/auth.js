import jwt from "jsonwebtoken"

import prisma from '../prisma/client.js'
import dotenv from "dotenv"
dotenv.config()
const auth =async (req,res,next)=>{
    try{
        const berearHeader=req.headers["authorization"]
        if(typeof berearHeader !="undefined"){
            const token=berearHeader.split(" ")[1]
            const user=jwt.verify(token,process.env.JWT_SECRET )
            console.log(user)
            req.token=user
            next()

        }
        else{
            res.status(401).json({Message:"No token found "})
        }
    }catch(err){
        res.status(403).json({Message:"Token invalid or expire"})
    }
}

export default auth