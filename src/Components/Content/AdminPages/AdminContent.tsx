import { Route, Routes } from "react-router-dom";
import AdminHeader from "./AdminHeader/AdminHeader";

import "./admincontent.css"
export default function AdminContent(){
    return(
        <div className="admin-content">
            <AdminHeader/>
            <div className="admin-content_main">
                <Routes>
                    <Route path="/" element={<div>Home</div>}/>
                    <Route path="/users" element={<div>Users</div>}/>
                </Routes>
            </div>
        </div>

    )
}