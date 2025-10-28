import express from "express"
import cors from "cors"
import dotenv from "dotenv";
import {connectDB} from "./config/db.js"
import notesRoutes from "./routes/notesRoutes.js"
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();
const PORT = process.env.PORT || 5001
const app = express();


//middleware -> authentication/rate limit
app.use(express.json()); // parse JSON bodies: req.body
app.use(cors({
    origin:"http://localhost:5173",
}))
app.use(rateLimiter);
app.use((req,res,next) =>{
    console.log(`Req method is ${req.method} & Req url is ${req.url}`);
    next();
})

app.use("/api/books", notesRoutes)


connectDB().then(() =>{
    app.listen(PORT, () => {
        console.log("Server started at port: ", PORT);
    });
})
