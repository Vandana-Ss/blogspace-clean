import { Route, Routes } from "react-router-dom";
import LandingPage from '../Pages/Landingpage';
import Signin from "../Pages/Signin";
import Signup from "../Pages/Signup";
import Mainpage from "../Pages/Mainpage";
import Writepage from "../Pages/Writepage";
import MyPosts from "../Pages/MyPosts";
import StatsPage from "../Pages/Statspage";
import ProfilePage from "../Pages/ProfilePage";

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/signin" element={<Signin />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/home" element={<Mainpage />} />
            <Route path="/write" element={<Writepage />} />
            <Route path="/my-posts" element={<MyPosts />} />
            <Route path="/my-stats" element={<StatsPage />} />
            <Route path="/my-profile" element={<ProfilePage />} />
        </Routes>
    );
}


export default AppRoutes;