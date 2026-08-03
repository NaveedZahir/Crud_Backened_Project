import {Router} from "express"
import {read_all_student,read_one,create_data,delete_std,update_std,search} from "../controllers/student.js"

import upload from "../middleware/file_upload.js"
const router=Router()
router.get("/all",read_all_student);
router.get("/:id",read_one);
router.post("/add",upload.single("profile_pic"),create_data)
router.delete("/delete/:id",delete_std)
router.put("/update/:id",upload.single("profile_pic"),update_std)
router.get("/search/:name",search)

export default router;

