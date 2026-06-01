import { ArrowLeftIcon } from "lucide-react";
import { useState } from "react"
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router"
import api from "../lib/axios";

const CreatePage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if(!title.trim() || !content.trim()){
      toast.error("All fields are required!!");
      return;
    }

    setLoading(true);
    try {
      await api.post("/notes", {
        title, 
        content
      });
      toast.success("Note Created Successfully");
      navigate("/")
    } catch (error) {
      console.log("Error creating the note",error);
      if (error.responce.status === 429){
        toast.error("Slow down! You're creating notes too fast", {
          duration : 4000,
          icon : "🛑"
        })
      }
      toast.error("Failed to create the Note");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">

          {/* Arrow functionality */}
          <Link to={"/"} className="btn btn-ghost mb-6">
            <ArrowLeftIcon className="size-5"/>
            Back to Home
          </Link>

          {/* Card Div */}
          <div className="card bg-base-100">  

            {/* Card body div */}
            <div className="card-body">

              {/* Title */}
              <h2 className="card-title text-2xl mb-4">Create New Note</h2>

              {/* Form */}
              <form onSubmit={handleSubmit}>

                {/* title div */}
                <div className="form-control mb-4">
                    {/* title label */}
                    <label className="label">
                      <span className="label-text">Title</span>
                    </label>
                    {/* title input area */}
                    <input type="text" 
                      placeholder="Note Title"
                      className="input input-bordered"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                </div>

                {/* content div */}
                <div className="form-control mb-4">
                  {/* content label */}
                  <label className="label">
                    <span className="label-text">Content</span>
                  </label>
                  {/* content input */}
                  <textarea
                    className="textarea textarea-bordered h-32" 
                    placeholder="Note Content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                  />
                </div>

                {/* Submit button */}
                <div className="card-actions justify-end">
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? "Creating..." : "Create Note"}
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>

      </div>
    </div>
  )
}

export default CreatePage
