import { BiPhone } from "react-icons/bi"; 
import { Link } from "react-router-dom"
import "./bookinghelp.css"
export default function BookingHelp(){
    return(
        <div className="booking-help">
            <p>Возникли вопросы?</p>
            <Link  to={"tel:894951234567"}><BiPhone /> +7 (495) 123-45-67</Link>
        </div>
    )
}