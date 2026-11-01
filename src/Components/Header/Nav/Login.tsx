import { BiUser } from "react-icons/bi"; 
import { Link } from "react-router-dom";
import { useAppSelector } from "../../../redux/hooksRedux";
import type { RootState } from "../../../redux/store";

export default function Login(){
    const user = useAppSelector((state: RootState) => state.user);
    
    return (
        <>
            {/* Если Id есть — ведем в профиль, если нет — на страницу входа */}
            <Link 
                to={user.Id ? "/profile" : "/auth"} 
                className="login-user"
            >
                <BiUser size={22}/>
            </Link>
        </>
    );
}
