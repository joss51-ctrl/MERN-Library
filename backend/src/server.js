import express from "express"
import cors from "cors"
import dotenv from "dotenv";

import {connectDB} from "./config/db.js"
import notesRoutes from "./routes/notesRoutes.js"
import rateLimiter from "./middleware/rateLimiter.js";

import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

dotenv.config();
const PORT = process.env.PORT || 5001
const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

//middleware -> authentication/rate limit
app.use(express.json()); // parse JSON bodies: req.body
if(process.env.NODE_ENV !== "production"){
    app.use(cors({
        origin:"http://localhost:5173",
    }))
}
app.use(rateLimiter);
app.use((req,res,next) =>{
    console.log(`Req method is ${req.method} & Req url is ${req.url}`);
    next();
})

app.use("/api/books", notesRoutes)


if(process.env.NODE_ENV === "production"){
    app.use(express.static(path.join(__dirname, "../../frontend/dist"))) 
    
    app.get("*", (req,res) =>{
        res.sendFile(path.join(__dirname, "../../frontend","dist","index.html"))
    });
}

connectDB().then(() =>{
    app.listen(PORT, () => {
        console.log("Server started at port: ", PORT);
    });
})
