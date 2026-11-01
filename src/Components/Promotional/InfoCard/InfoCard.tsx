import { BiPhone } from "react-icons/bi"; 
import { BiBriefcase } from "react-icons/bi"; 
import { Link } from "react-router-dom";
import "./infocard.css"
export default function InfoCard(){
    return(
        <>
            <div className="info-card">
                <p className="info-card_title">Ремонт авто без сюрпризов в счёте</p>
                <div className="info-card_date">
                    <BiBriefcase /> <p>С 2008 ГОДА · ГАРАНТИЯ 12 МЕСЯЦЕВ</p>
                </div>
                <p className="info-card_description">
                    Диагностика за 40 минут, честная смета до начала работ и гарантия на запчасти. 
                    Запишитесь онлайн — перезвоним в течение 15 минут.
                </p>
                <div className="info-card_service">
                    <Link to="/recording">ЗАПИСАТЬСЯ НА СЕРВИС</Link>
                    <a href="tel:+74951234567"><BiPhone />+7 (495) 123-45-67</a>
                </div>
                <div className="info-card_rating">
                    <div className="info-card_rating-work">
                        <p>17 лет</p>
                        <p>опыт работы</p>
                    </div>
                    <div className="info-card_rating-work">
                        <p>24 000 +</p>
                        <p>выполненых работ</p>
                    </div>
                    <div className="info-card_rating-work">
                        <p>4.9</p>
                        <p>рейтинг клиентов</p>
                    </div>
                </div>
            </div>
        </>
    )
}