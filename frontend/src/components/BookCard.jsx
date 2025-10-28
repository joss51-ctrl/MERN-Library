import { Link } from "react-router-dom";
import { formatDate } from "../lib/utils";


const BookCard = ({ note, setBooks }) => {
  // const handleDelete = async (e, id) => {
  //   e.preventDefault();

  //   if (!window.confirm("Delete this Book?")) return;

  //   try {
  //     await api.delete(`/books/${id}`);
  //     setBooks((prev) => prev.filter((book) => book._id !== id));
  //     toast.success("Book deleted successfully");
  //   } catch (error) {
  //     console.log("Error in handle delete", error);
  //     toast.error("Failed to delete book");
  //   }
  // };

  return (
    <div className="relative h-96 w-full max-w-sm rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group perspective">
      <Link
        to={`/note/${note._id}`}
        className="absolute inset-0 w-full h-full transition-transform duration-700 ease-in-out transform-gpu group-hover:rotate-y-180 preserve-3d"
      >
        <div className="absolute inset-0 w-full h-full backface-hidden bg-base-300 flex flex-col">
          {note.coverImage && note.coverImage.trim() !== "" ? (
            <figure className="h-48 w-full overflow-hidden">
              <img
                src={note.coverImage}
                alt={note.title}
                className="object-cover w-full h-full"
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/300x400?text=No+Image";
                  e.target.alt = "No cover image available";
                }}
              />
            </figure>
          ) : (
            <div className="h-48 w-full bg-base-200 flex items-center justify-center text-base-content/50 italic">
              No Cover Image
            </div>
          )}

          {/* Fronty card */}
          <div className="card-body p-4 flex-grow">
            <h3 className="card-title text-base-content text-lg line-clamp-1 mb-1">
              {note.title}
            </h3>
            <div className="flex justify-between text-sm text-base-content/70 mb-2">
              <span className="line-clamp-1">👤 {note.author}</span>
              <span className="badge badge-outline badge-primary badge-sm">
                {note.category}
              </span>
            </div>
            <p className="text-base-content/70 line-clamp-4 text-sm">
              {note.description || "No description provided."}
            </p>
            <div className="card-actions justify-between items-center mt-auto pt-2">
              <span className="text-sm text-base-content/60">
                {note.createdAt
                  ? formatDate(new Date(note.createdAt))
                  : "No date"}
              </span>
            </div>
          </div>
        </div>

        {/* Back card */}
        <div className="absolute inset-0 w-full h-full backface-hidden bg-base-100 flex flex-col items-center p-4 rotate-y-180">
          {note.coverImage && note.coverImage.trim() !== "" ? (
            <figure className="h-48 w-full overflow-hidden mb-4 flex-shrink-0">
              <img
                src={note.coverImage}
                alt={note.title}
                className="object-contain w-full h-full"
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/300x400?text=No+Image";
                  e.target.alt = "No cover image available";
                }}
              />
            </figure>
          ) : (
            <div className="h-48 w-full bg-base-200 flex items-center justify-center text-base-content/50 italic mb-4">
              No Cover Image
            </div>
          )}
          <h3 className="text-xl font-bold text-primary mb-2 text-center flex-shrink-0">
            {note.title}
          </h3>
          <p className="text-base-content text-center text-xs flex-grow overflow-y-auto">
            {note.description || "No detailed description available."}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default BookCard;
