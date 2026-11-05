import { AiOutlineHome } from "react-icons/ai"; 
import { GrUserWorker } from "react-icons/gr"; 
import { RiAdminLine } from "react-icons/ri"; 
import { GiExitDoor } from "react-icons/gi"; 
import { AiOutlineRight } from "react-icons/ai"; 
import { AiOutlineLeft } from "react-icons/ai"; 
import { AiOutlineUser } from "react-icons/ai"; 
import { Link } from "react-router-dom";
import "./sidepanel.css";
import { useAppDispatch } from "../../../redux/hooksRedux";
import { logout } from "../../../redux/Profile/user";
import { useRef, useState, useEffect } from "react";
import { UserRole } from "../../../DataType";

interface panelType{
    Role : UserRole
}
export default function SidePanel({Role}:panelType) {
    const dispatch = useAppDispatch()
    const [openPanel, setOpenPanel] = useState<boolean>(false);
    const sidePanel = useRef<HTMLDivElement | null>(null);
    
    // Оборачиваем слушатель событий в useEffect
    useEffect(() => {
        // Типизируем событие как MouseEvent
        const handleClickOutside = (event: MouseEvent) => {
            // Исправлено: приводим event.target к типу Node
            if (openPanel && sidePanel.current && !sidePanel.current.contains(event.target as Node)) {
                setOpenPanel(false);
            }
        };

        // Навешиваем событие
        document.addEventListener('mousedown', handleClickOutside);
        
        // Обязательно убираем событие при размонтировании
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [openPanel]); // Эффект перезапускается при изменении openPanel

    return (
        <div ref={sidePanel} className={`side-panel ${openPanel ? "open-panel" : ""}`}  >  
            <button onClick={() => setOpenPanel(!openPanel)}>
                 {openPanel ? <AiOutlineLeft /> : <AiOutlineRight />}
            </button>
            <Link to="/profile"><AiOutlineHome /> Домашная страница</Link>
            <Link to="/profile/user"><AiOutlineUser /> Профиль</Link>
            {
                Role == UserRole.Admin ? <Link to="/profile/admin"><RiAdminLine /> Администратор</Link> : <></>
            }
            {
                Role == UserRole.Employee ? <Link to="profile/employee"><GrUserWorker /> Сотрудник</Link> : <></>
            }
            <Link to="/profile/auth" onClick={()=>dispatch(logout())}><GiExitDoor /> Выход</Link>
        </div>
    );
}
