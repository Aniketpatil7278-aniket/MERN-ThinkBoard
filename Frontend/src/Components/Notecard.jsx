import { PenBoxIcon, Trash2Icon } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'
import { formatDate } from '../Lib/Utile'
import api from "../lib/axios";
import toast from "react-hot-toast";

const Notecard = ({note,setNotes}) => {
    const handleDelete= async(e,id)=>{
        e.preventDefault(); //get rid of the navigate behaviour
        if(!window.confirm("Are You Sure You Wnat delete this note")) return;

        try {
            await api.delete(`/notes/${id}`);
            setNotes((prev)=>prev.filter(note =>note._id !== id)) //get rid of the deleted one 
            toast.success("Note has delete Successfully!");
            
        } catch (error) {
            console.log("Error in the hamdledelete function",error);
            toast.error("Failed to delete the Note");
            
        }

         
    }
  return (
    <Link to ={`/note/${note._id}`}
    className='card bg-base-100 hover:shadow-lg transition-all duration-200 border-t border-solid  border-[#00FF9D]'>
        <div className='card-body '>
            <h3 className='card-title text-base-content'>{note.title}</h3>
            <p className='text-base-content/70 line-clamp-3 '>{note.content}</p>
            <div className='card-actions justify-between items-center mt-4 '>
                <span className='text-sm text-base-content/60 '> 
                    {formatDate(new Date(note.createdAt))}
                </span>
                <div className='flex items-center gap-1'>
                    <PenBoxIcon className='size-4'></PenBoxIcon>
                    <button className='btn btn-ghost btn-xs text-error' onClick={(e)=>handleDelete(e,note._id)}>
                        <Trash2Icon className='size-4 '></Trash2Icon>
                    </button>

                </div>

            </div>
        </div>
        </Link>
  )
}

export default Notecard
