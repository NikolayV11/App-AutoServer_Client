import { Route, Routes } from "react-router-dom"
import "./contentprofile.css"
import ClientContent from "../ClientContent/ClientContent"

export default function ContentProfile(){
    return(
        <div className="content-profile">
            <Routes>
               <Route path="user" element={<ClientContent/>} />
            </Routes>
        </div>
    )
}