import Layout from "../components/Layout"
import { useRef, useState } from "react"
import { useNavigate } from "react-router-dom";

function Writepage() {

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault()

        {/*if (title === "" || content === "") {
            alert("Please fill in both fields")
            return
        }*/}

        const oldTitle = JSON.parse(localStorage.getItem("titles")) || [];
        const oldContent = JSON.parse(localStorage.getItem("contents")) || [];

        const newTitle = {
            id: Date.now(),
            name: title,
            createdDate: new Date().toLocaleDateString(),
            createdAt: new Date().toISOString()
        }

        const newContent = {
            id: Date.now(),
            name: content,
            createdAt: new Date().toISOString()
        }

        localStorage.setItem("titles", JSON.stringify([...oldTitle, newTitle]));
        localStorage.setItem("contents", JSON.stringify([...oldContent, newContent]));

        navigate('/posts')
    }


    const titleRef = useRef(null);
    const contentRef = useRef(null);

    const autoResize = (e) => {
        e.target.style.height = "auto";
        e.target.style.height = e.target.scrollHeight + "px";
    }

    const improveWriting = async () => {
        const res = await fetch("http://localhost:5000/api/improve",
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text: contentRef.current.value })
            }
        )
        const data = await res.json();
        console.log(data);

        if (data.result) {
            contentRef.current.value = data.result;
        } else {
            contentRef.current.value = "Error improving text";
        }
    }

    return (
        <Layout>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-3xl mx-auto">
                <textarea
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Title..."
                    ref={titleRef}
                    onInput={autoResize}
                    className="text-4xl lg:text-4xl md:text-3xl sm:text-2xl 
                              focus:outline-none font-semibold resize-none w-full
                              leading-tight" />
                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Content..."
                    ref={contentRef}
                    onInput={autoResize}
                    className="font-times text-md lg:text-lg md:text-md sm:text-sm focus:outline-none resize-none w-full" />

                <button className={`p-2 rounded text-white ${title.trim() === "" 
                        ? "bg-violet-300 cursor-not-allowed"
                        : "bg-violet-500 hover:bg-violet-600"
                    }`}>
                    Submit
                </button>
            </form>
            <button
                onClick={improveWriting}
                disabled={title.trim() === "" || content.trim() === ""}
                className={`p-2 rounded text-white ${title.trim() === "" || content.trim() === ""
                    ? "bg-orange-300 cursor-not-allowed"
                    : "bg-orange-500 hover:bg-orange-600"
                    }`}
            >
                Improve Writing
            </button>

        </Layout>
    )
}

export default Writepage