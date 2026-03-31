import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import noteRoutes from "./routes/notesRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());


mongoose
  .connect("mongodb://127.0.0.1:27017/Note")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.get('/', (req,res)=> {
    res.json("app running successfully")
})

app.use("/notes", noteRoutes);

app.listen(3000, () => console.log("Server running on port 3000"));
