import express from "express"
import { addBook, deleteBook, getBook, updateBook, getBookById } from "../controllers/Controller.js";

const router = express.Router();


router.get("/", getBook); 

router.get("/:id", getBookById); 

router.post("/", addBook);

router.put("/:id", updateBook)

router.delete("/:id", deleteBook);
export default router;