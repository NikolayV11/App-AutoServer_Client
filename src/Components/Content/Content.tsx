import { Route, Routes } from "react-router-dom";
import Home from "../../Pages/Home";
import Service from "../../Pages/Service";
import Plug from "../../Pages/Plug";
import Auth from "../../Pages/Auth";
import Profile from "../../Pages/Profile";
import ProtectedRoute from "./ProtectedRoute";


export default function Content(){
    return(
        <>
            <div className="content">
                <div className="content-block">
                <Routes>
                        <Route path="/" element={<Home/>}/>,
                        <Route path="/auth" element={<Auth/>}/>,
                        <Route path="/service" element={<Service/>}/>,
                        <Route element={<ProtectedRoute to="/auth"/>}>
                            <Route path="/profile/*" element={<Profile />} />
                        </Route>
                        <Route path="*" element={<Plug/>}/>
                </Routes>
                </div>
            </div>
        </>
    )
}