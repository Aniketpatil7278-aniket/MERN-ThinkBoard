import mongoose from "mongoose";

// 1 - Create the schema
const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,   
    },
    content: {
      type: String,
      required: true,   
    },
  },
  { timestamps: true } 
);

// 2 - Create model from schema
const Note = mongoose.model("Note", noteSchema);

export default Note;
