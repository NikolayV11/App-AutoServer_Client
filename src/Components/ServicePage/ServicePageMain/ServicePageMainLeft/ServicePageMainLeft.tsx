import SelectionCar from "./SelectionCar/SelectionCar"
import ServiceBlockContacts from "./ServiceBlockContacts/ServiceBlockContacts"
import ServiceSelection from "./ServiceSelection/ServiceSelection"
import ServiceTimeSelection from "./ServiceTimeSelection/ServiceTimeSelection"
import "./servicepagemainleft.css"

export default function ServicePageMainLeft(){
    return(
        <div className="service-page-main-left">
            <ServiceSelection/>
            <SelectionCar />
            <ServiceTimeSelection/>
            <ServiceBlockContacts />
        </div>
    )
}