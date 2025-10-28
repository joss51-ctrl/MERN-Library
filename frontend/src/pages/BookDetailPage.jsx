import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { ArrowLeft, Trash2 } from "lucide-react";
import api from "../lib/axios";

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState({
    title: "",
    author: "",
    category: "",
    description: "",
    coverImage: "", 
  });


  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await api.get(`/books/${id}`);
        setBook(res.data);
      } catch (err) {
        toast.error("Failed to load book data");
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);


  const handleSave = async () => {
    if (!book.title || !book.author || !book.category || !book.description) {
      toast.error("All text fields are required");
      return;
    }

    setSaving(true);
    

    try {
      await api.put(`/books/${id}`, book); 
      toast.success("Book updated successfully!");
      navigate("/");
    } catch (err) {
      console.error("Error updating book:", err);
      toast.error("Failed to update book");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;
    try {
      await api.delete(`/books/${id}`);
      toast.success("Book deleted successfully!");
      navigate("/");
    } catch {
      toast.error("Failed to delete book");
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );

  return (
    <div className="min-h-screen bg-base-200 flex flex-col items-center px-4 py-8">
       <div className="flex justify-between items-center w-full max-w-3xl mb-6">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-sm text-primary hover:underline"
        >
          <ArrowLeft size={18} /> Back to Books
        </button>
        <button
          onClick={handleDelete}
          className="btn btn-outline btn-error flex items-center gap-2"
        >
          <Trash2 size={18} /> Delete Book
        </button>
      </div>

      {/* Card Form */}
      <div className="card bg-base-100 shadow-xl w-full max-w-3xl">
        <div className="card-body space-y-4">
          <h2 className="text-2xl font-bold text-center mb-4">
            Edit Book Details
          </h2>

          {/* Title */}
           <div className="form-control">
             <label className="label">
               <span className="label-text font-semibold">Title</span>
             </label>
             <input
               type="text"
               placeholder="Enter book title"
               className="input input-bordered w-full"
               value={book.title}
               onChange={(e) => setBook({ ...book, title: e.target.value })}
             />
           </div>

           {/* Author */}
           <div className="form-control">
             <label className="label">
               <span className="label-text font-semibold">Author</span>
             </label>
             <input
               type="text"
               placeholder="Enter author name"
               className="input input-bordered w-full"
               value={book.author}
               onChange={(e) => setBook({ ...book, author: e.target.value })}
             />
           </div>

           {/* Description */}
           <div className="form-control">
             <label className="label">
               <span className="label-text font-semibold">Description</span>
             </label>
             <textarea
               placeholder="Write a short description..."
               className="textarea textarea-bordered w-full min-h-[120px]"
               value={book.description}
               onChange={(e) =>
                 setBook({ ...book, description: e.target.value })
               }
             />
           </div>

           {/* Category */}
           <div className="form-control">
             <label className="label">
               <span className="label-text font-semibold">Category</span>
             </label>
             <input
               type="text"
               placeholder="e.g. Fantasy, Science, Biography"
               className="input input-bordered w-full"
               value={book.category}
               onChange={(e) => setBook({ ...book, category: e.target.value })}
             />
           </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Cover Image (URL)</span>
            </label>
            <input
              type="text" 
              placeholder="https://example.com/image.png"
              className="input input-bordered w-full"
              value={book.coverImage} 
              onChange={(e) => setBook({ ...book, coverImage: e.target.value })} 
            />
          </div>

          <label className="label">
            <span className="label-text font-semibold">Cover Preview</span>
          </label>
          <div className="flex justify-center py-4">
            {book.coverImage ? (
              <img
                src={book.coverImage} 
                alt="Cover Preview"
                className="w-40 h-56 object-cover rounded-lg shadow-md"
                onError={(e) => e.target.style.display = 'none'} 
              />
            ) : (
              <div className="w-40 h-56 rounded-lg bg-base-200 flex items-center justify-center text-sm text-base-content/50">
                No Preview
              </div>
            )}
          </div>

           <div className="flex justify-end pt-2">
            <button
              className="btn btn-primary px-6"
              disabled={saving}
              onClick={handleSave}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditBook;