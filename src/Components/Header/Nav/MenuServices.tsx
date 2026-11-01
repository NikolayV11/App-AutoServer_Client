import { Link } from "react-router-dom"
import "./menuservices.css"

interface NavigationLink{
    url: string;
    title: string;
}

const arrayLinkMenu: NavigationLink[] = [{
    url: "/service",
    title: "Услуги"
},{
    url:"/ADVANTAGES",
    title: "ПРЕИМУЩЕСТВА"
},{
    url:"/REVIEWS",
    title:"ОТЗЫВЫ"
},{
    url:"/CONTACTS",
    title:"КОНТАКТЫ"
}]
export default function MenuServices(){
    return(
        <>
            <div className="menu_services">
                {arrayLinkMenu.map(l=>(<Link to={l.url.toLocaleLowerCase()}>{l.title.toLocaleLowerCase()}</Link>))}
            </div>
        </>
    )
}