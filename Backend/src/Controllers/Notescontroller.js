
import Note from "../models/Note.js";

//get the all notes 
export const getAllnotes = async (req, res) => {
  try {
    const notes = await Note.find().sort({createdAt:-1}); // -1 create sort desc. order (new first order)
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error in getAllnotes:", error.message);
    res.status(500).json({ message: error.message });
  }
};

//get the note by ID

export const getnotebyid = async (req, res) => {
  try {
    const note1 = await Note.findById(req.params.id);

    if (!note1) {
      return res.status(404).json({ message: "Note is not found" });
    }

    res.json(note1);
  } catch (error) {
    console.error("Error in getnotebyid:", error.message);
    res.status(500).json({ message: error.message });
  }
};


//create the note function 
export const createnote = async(req, res) => {
   try {
    const {title, content}= req.body
    const newNote=new Note({title, content})
    await newNote.save();
    res.status(201).json({message:"new note create successfully"});
    
   } catch (error) {
    console.error("Error in the createnote method",error);
    res.status(500).json({message:"Internal server Errorr a"});
    
   }
};

//update the note
export const updatenote=async(req,res)=>{
  try {
    const {title,content}=req.body;
    const updatedNote= await Note.findByIdAndUpdate(
      req.params.id,{title,content},
      {new:true}
    );
  if (!updatedNote) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json({message:"Note Update successfully",updatedNote});
  } catch (error) {
    console.error("Error in the Updatenote",error);
    res.status(500).json({message:"Internal server Error"});
  }

}

export const deletenote=async(req,res)=>{
  try {
    const deletNote= await Note.findByIdAndDelete(req.params.id)
    if(!deletNote) return res.status(404).json({message:"Not found the ID"});
    res.status(200).json({message:"Note delete Successfully "});
  } catch (error) {
    console.error("error in the deletenote method",error);
    res.status(500).json({message:"Internal server Error !"});
    
  }

}
