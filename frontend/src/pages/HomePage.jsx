import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import RateLimitedUI from "../components/RateLimitedUI";
import BookCard from "../components/BookCard";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const HomePage = () => {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await api.get("/books");
        console.log("Fetched books:", res.data);
        setBooks(res.data);
        setIsRateLimited(false);
      } catch (error) {
        console.error("Error fetching books:", error);
        if (error.response?.status === 429) {
          setIsRateLimited(true);
        } else {
          toast.error("Failed to load data");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="max-w-7xl mx-auto p-4 mt-6">
        {isRateLimited ? (
          <RateLimitedUI />
        ) : loading ? (
          <div className="text-center text-primary py-10">Loading Books...</div>
        ) : books.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {books.map((note) => (
              <BookCard key={note._id} note={note} setBooks={setBooks} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col justify-center text-center py-26 mx-auto max-w-md space-y-6">
            <p className="text-base font-bold mb-4">
              No books found.
            </p>
            <p className="text-base-content/70">Lets create one!</p>
            <Link to="/create" className="btn btn-primary">
              Create your first book
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
