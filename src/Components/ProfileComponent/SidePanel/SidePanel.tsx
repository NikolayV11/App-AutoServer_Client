import { GiExitDoor } from "react-icons/gi"; 
import { AiOutlineRight } from "react-icons/ai"; 
import { AiOutlineLeft } from "react-icons/ai"; 
import { AiOutlineUser } from "react-icons/ai"; 
import { Link } from "react-router-dom";
import "./sidepanel.css";
import { useAppDispatch } from "../../../redux/hooksRedux";
import { logout } from "../../../redux/Profile/user";
import { useRef, useState, useEffect } from "react"; // 1. Добавили useEffect

export default function SidePanel() {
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
            <Link to="/profile/user"><AiOutlineUser /> user</Link>
            <Link to="/auth" onClick={()=>dispatch(logout())}><GiExitDoor /></Link>
        </div>
    );
}
