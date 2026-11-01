import { BiArrowToRight } from "react-icons/bi"; 
import { Link } from "react-router-dom";
import "./serviceblock.css";
import { arrayServiceCard } from "../../DataType";
import ServiceCard from "./ServiceCard/ServiceCard";

export default function ServiceBlock(){
    return (
        <div className="serviceblock">
            <div className="serviceblock-header">
                <p className="serviceblock-header-title">Услуги и цены</p>
                <div className="serviceblock-header-description">
                    <p className="serviceblock-header-description-info">Популярные работы</p>
                    <Link to={"/service"} className="serviceblock-header-description-service">Все услуги <BiArrowToRight /></Link>
                </div>
            </div>
            <div className="serviceblock-details">
                {arrayServiceCard.map(c => ServiceCard(c))}
            </div>
        </div>
    )
}