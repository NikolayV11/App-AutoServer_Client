import { NavLink } from "react-router-dom";
import "./adminheader.css"
export default function AdminHeader(){
    return(
        <div className="admin-header">
            <NavLink to="/profile/admin" end>Home</NavLink>
            <NavLink to="/profile/admin/users">Users</NavLink>
            <NavLink to="/profile/admin/cars">Cars</NavLink>
        </div>
    )
}