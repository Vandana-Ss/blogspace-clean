import Layout from "../components/Layout";
import { useEffect } from "react";

function Mainpage() {
    useEffect(() => {
        console.log("rendered mainpage");
    }, []);

    return (
        <Layout>
            <h1 className="text-2xl font-bold">Welcome to BlogSpace Home!</h1>
            
        </Layout>
    )
}

export default Mainpage;
