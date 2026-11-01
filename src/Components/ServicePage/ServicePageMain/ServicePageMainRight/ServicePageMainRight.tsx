import BookingHelp from "./BookingHelp/BookingHelp"
import BookingSummary from "./BookingSummary/BookingSummary"
import "./servicepagemainright.css"
export default function ServicePageMainRight(){
    return(
        <div className="service-page-main-right">
            <BookingSummary/>
            <BookingHelp/>
        </div>
    )
}