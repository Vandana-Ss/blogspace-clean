import { useState, useEffect } from 'react'
import Layout from '../components/Layout';

function MyPosts(){

    const [titles, setTitles] = useState([]);
    const [contents, setContents] = useState([]);

    useEffect(() => {
        const storedTitles = JSON.parse(localStorage.getItem("titles")) || [];
        const storedContents = JSON.parse(localStorage.getItem("contents")) || [];

        storedTitles.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        storedContents.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

        setTitles(storedTitles);
        setContents(storedContents);
    }, []);

    return(
        <Layout>
            <h2 className="text-2xl font-bold mb-4">My Posts</h2>
        <div className="space-y-4">
            {titles.map((title, index) => (
                <div key={title.id} className="border-b pb-2">
                    <h3 className="text-xl font-semibold">{title.name}</h3>
                    <p className='text-gray-500 text-xs'>{title.createdAt}</p>
                    {/*<p className="text-gray-600">{contents[index]?.name}</p>*/}
                </div>
            ))}
        </div>
        </Layout>
    )
}

export default MyPosts