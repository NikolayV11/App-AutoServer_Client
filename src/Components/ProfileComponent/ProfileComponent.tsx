import { Routes, Route, Link } from "react-router-dom";

import "./profilecomponent.css";
import { useAppSelector } from "../../redux/hooksRedux";
import { roleTranslations, UserRole } from "../../DataType";
import SidePanel from "./SidePanel/SidePanel";
import ContentProfile from "./ContentProfile/ContentProfile";

export default function ProfileComponent() {
    // Достаем данные пользователя из Redux
   

    return (
        <div className="profile-component" style={{color:"#fff"}}>
            <div className="profile-component_main">
               <SidePanel/>
               <ContentProfile/>
            </div>
        </div>
    );
}
