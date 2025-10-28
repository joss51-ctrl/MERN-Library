import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { ArrowLeftIcon } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../lib/axios";

const CreatePage = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    author: "",
    description: "",
    category: "",
    coverImage: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.title.trim() ||
      !form.author.trim() ||
      !form.description.trim() ||
      !form.category.trim()
    ) {
      toast.error("All fields are required");
      return;
    }

    setLoading(true);

    try {
      const res = await api.post("/books", form);

      toast.success("Book added successfully!");
      console.log("Created book:", res.data);

      navigate("/");
    } catch (error) {
      console.error("Error creating book:", error);

      if (error.response && error.response.status === 429) {
        toast.error("Too many requests", { duration: 4000 });
      } else {
        toast.error("Failed to add book");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="mx-auto max-w-2xl py-4">
        <Link to={"/"} className="btn btn-ghost rounded-full ">
          <ArrowLeftIcon className="size-5" />
          Back to home
        </Link>
      </div>

      <div className="max-w-2xl mx-auto p-6 bg-base-200 rounded-xl shadow-lg mt-2">
        <h2 className="text-2xl font-bold text-primary text-center mb-6 ">
          Add New Book
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block mb-1 font-medium text-base-content">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter book title"
              required
              className="input input-bordered w-full"
            />
          </div>

          {/* Author */}
          <div>
            <label className="block mb-1 font-medium text-base-content">
              Author
            </label>
            <input
              type="text"
              name="author"
              value={form.author}
              onChange={handleChange}
              placeholder="Enter author name"
              required
              className="input input-bordered w-full"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block mb-1 font-medium text-base-content">
              Category
            </label>
            <input
              type="text"
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="Enter category e.g. Fantasy, Science, Biography"
              className="input input-bordered w-full"
            />
          </div>


          {/* Description */}
          <div>
            <label className="block mb-1 font-medium text-base-content">
              Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Enter book description"
              rows="4"
              required
              className="textarea textarea-bordered w-full resize-none"
            ></textarea>
          </div>

          {/* Cover Image */}
          <div>
            <label className="block mb-1 font-medium text-base-content">
              Cover Image URL
            </label>
            <input
              type="text"
              name="coverImage"
              value={form.coverImage}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="input input-bordered w-full"
            />

            {/* Preview image */}
            {form.coverImage && (
              <div className="mt-3 flex justify-center">
                <img
                  src={form.coverImage}
                  alt="Cover Preview"
                  className="w-40 h-56 object-cover rounded-lg shadow-md border border-base-300"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              </div>
            )}
          </div>

          {/* Submit*/}
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full mt-4"
          >
            {loading ? "Saving..." : "Add Book"}
          </button>
        </form>
      </div>
    </>
  );
};

export default CreatePage;
