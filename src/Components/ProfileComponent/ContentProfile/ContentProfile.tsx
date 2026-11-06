import { Route, Routes } from "react-router-dom"
import "./contentprofile.css"
import { lazy } from "react"

const ClientContent = lazy(() => import("../../Content/ClientPages/ClientContent/ClientContent"))
const ClientProfile = lazy(() => import("../../Content/ClientPages/ClientProfile/ClientProfile"))
const AdminContent = lazy(() => import("../../Content/AdminPages/AdminContent"))
export default function ContentProfile(){
    return(
        <div className="content-profile">
            <Routes>
                <Route path="/" element={<ClientContent/>} />
                <Route path="/user" element={<ClientProfile/>} />
                <Route path="/admin/*" element={<AdminContent/>} />
            </Routes>
        </div>
    )
}