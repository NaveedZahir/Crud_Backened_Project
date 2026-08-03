import express from "express"
import dotenv from "dotenv";
import { fileURLToPath } from "url";
dotenv.config();
import router from "./routes/std_route.js"
import { MulterError } from "multer";
import cors from "cors"
import path from "path"
import auth from "./middleware/auth.js"
import router1 from "./routes/user.js"
import rateLimit from "express-rate-limit";
import helmet from "helmet";
const app=express()
const __filename = fileURLToPath(import.meta.url);

const __dirname = path.dirname(__filename)
const limiter=rateLimit({
    windowMs:1000*60*1,
    max:5,
    message:"Too many request from this id..."
})
//app.use(helmet())  ## use this in production to provide security 
app.use(limiter)
app.use(cors())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads",express.static(path.join(__dirname,"uploads")))
app.use("/user",router1)
app.use(auth)
app.use("/student",router)
app.use((error,req,res,next)=>{
    if(error instanceof MulterError){
        res.status(500).send({"message":"Image error ",'EROOR':error})
    }
    else if(error){
        res.status(500).send({"Message":"Some error can occur","ERROR":error})
    }
})
app.use(express.json());
app.listen(3000,()=>{
    console.log("Server is running ")
     
})
