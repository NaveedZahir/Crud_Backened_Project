import multer from "multer";
import path from "path"

const storage=multer.diskStorage({
destination:(req,file,cb)=>{
    cb(null,"./uploads")
},
filename:(req,file,cb)=>{
   const Name=Date.now()+path.extname(file.originalname)
   cb(null,Name)
}
})

const filefilter=(req,file,cb)=>{
    if(file.mimetype.startsWith("image/")){
        cb(null,true)
    }
    else{
        cb(new Error("Only images are allowed to upload "),false)
    }
}
const upload=multer({
    storage:storage,
    fileFilter:filefilter,
    limits:{
        fileSize:1024*1024*5
    }
})
export default upload