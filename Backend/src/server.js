
import express from "express";
import dotenv from "dotenv";
import NotesRouter from "./Routes/NotesRoutes.js";
import { connectDB } from "./Config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";
import cors from "cors";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;


app.use(cors({
  origin:"http://localhost:5173",
}
));
//middleware 
app.use(express.json()); // this middleware will parse JSON bodies: req.body
app.use(rateLimiter);

app.use("/api/notes", NotesRouter);

//our simple  custom middleware    
// app.use((req, res, next) => {
//   console.log(`Req method is ${req.method} & Req URL is ${req.url}`);
//   next();
// });

// ✅ Connect DB before routes
connectDB().then(()=>{
  app.listen(PORT, () => {
  console.log(`🚀 Server started on PORT: ${PORT}`);
});
});

