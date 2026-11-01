import { BiRuble } from "react-icons/bi"; 
import { Link } from "react-router-dom";
import "./servicecard.css"
import type { serviceCard } from "../../../DataType";

export default function ServiceCard({ img: IconComponent, numberCard, title, description, price, link }: serviceCard){
    return(
        <div className="servicecard">
            <Link to={link}>
                <div className="servicecard-header">
                    <IconComponent className="servicecard-header_icon" />
                    <p>{numberCard}</p>
                </div>
                <div className="servicecard-content">
                    <p className="servicecard-content_title">{title}</p>
                    <p className="servicecard-content_description">{description}</p>
                </div>
                <div className="servicecard-bottom">
                    <p className="servicecard-bottom_price">от {price} <BiRuble /></p>
                    <p className="servicecard-bottom_link">записаться</p>
                </div>
            </Link>
        </div>
    )
}