import Note from "../model/Note.js"

// GetBook
export const  getBook = async (req,res) =>{
    try {
        const books = await Note.find().sort({createdAt:1})
        res.status(200).json(books) 
    } catch (error) {
        console.error("error in getBook", error)
        res.status(500).json({message: "Internal server error"})
    }
}; 

// GetBookByID
export async function getBookById(req,res) {
    try {
        const book = await Note.findById(req.params.id);
        if(!book) return res.status(404).json({message:"Books not found"})
        res.json(book)
    } catch (error) {
        console.error("error in search Book", error)
        res.status(500).json({message: "Error in searchBook"})    
    }
};

// AddBook
export const addBook = async(req,res) =>{
    try {
        const {title, author, description, category, coverImage} = req.body;
        const newBooks = new Note({title, author, description, category, coverImage})

        await newBooks.save()
        res.status(201).json(newBooks)
    } catch (error) {
        console.error("error in getBook", error)
        res.status(500).json({message: "Error in create note"})       
    }
};


// UpdateBook
export async function updateBook(req,res)  {
    try {
        const {title, author, description, category, coverImage} = req.body;
        const updateBook = await Note.findByIdAndUpdate(req.params.id, {title, author, description, category, coverImage},
            {
                new:true,
            }
        );
        if(!updateBook) return res.status(404).json({message:"Books not found"})
        
        res.status(200).json(updateBook)

    } catch (error) {
        console.error("error in updateBook", error)
        res.status(500).json({message: "Error in updateBook"})          
    }
}

// DeleteBook
export async function deleteBook(req, res) {
  try {
    const deletedBook = await Note.findByIdAndDelete(req.params.id);

    if (!deletedBook) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json({ message: "Book deleted successfully" });

  } catch (error) {
    console.error("Error in deleteBook:", error);
    res.status(500).json({ message: "Error deleting book" });
  }
}