import { Route, Routes,  } from "react-router-dom";
import AdminHeader from "./AdminHeader/AdminHeader";

const PageCars = lazy(() => import("./PageCars/PageCars"))

import "./admincontent.css"
import { lazy } from "react";
export default function AdminContent(){
    return(
        <div className="admin-content">
            <AdminHeader/>
            <div className="admin-content_main">
                <Routes>
                    <Route path="/" element={<div>Home</div>}/>
                    <Route path="/users" element={<div>Users</div>}/>
                    <Route path="/cars" element={<PageCars/>}/>
                </Routes>
            </div>
        </div>

    )
}