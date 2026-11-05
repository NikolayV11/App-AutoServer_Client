import "./profilecomponent.css";
import SidePanel from "./SidePanel/SidePanel";
import ContentProfile from "./ContentProfile/ContentProfile";
import { useAppSelector } from "../../redux/hooksRedux";

export default function ProfileComponent() {
   const Role = useAppSelector(state => state.user.Role)

    return (
        <div className="profile-component" style={{color:"#fff"}}>
            <div className="profile-component_main">
               <SidePanel Role={Role}/>
               <ContentProfile/>
            </div>
        </div>
    );
}
