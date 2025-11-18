import express from "express";
const router=express.Router();

import { getAllnotes, createnote, updatenote, deletenote,getnotebyid } from "../Controllers/Notescontroller.js";
//get router 
router.get("/", getAllnotes);

router.get("/:id", getnotebyid);



//post routes 
router.post("/",createnote);

//put or update routes 
router.put("/:id",updatenote);

//delete routes 
router.delete("/:id",deletenote);

export default router;







// //creating the routes  get routes 
// app.get("/api/notes", (req,res)=>{
//     //send the same data 
//     res.status(200).send("you get 255 notes ");
// });

// //post routes 
// app.post("/api/postapi", (req,res)=>{
//     res.status(201).json({message:" Note post create successfully!"});
// });

// //put or update routes 
// app.put("/api/putapi/:id",(req,res)=>{
//     res.status(200).json({message:"Note post is updated successfully!"});
// });

// //delete routes 
// app.delete("/api/deleteapi/:id",(req,res)=>{
//     res.status(200).json({message:"Note delete the post successfully!"});
// })