import { GrServices } from "react-icons/gr"; 
import { Link } from "react-router-dom";
import "./plugcontent.css"
export default function PlugContent(){
    return(
        <div className="plug-content">
            <GrServices />
            <p>Страница в разработке <br/> или не найтена</p>
            <Link to={"/"}>Вернутся на главную страницу</Link>
        </div>
    )
}