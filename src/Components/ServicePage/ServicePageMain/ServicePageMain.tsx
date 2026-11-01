import ServicePageMainLeft from "./ServicePageMainLeft/ServicePageMainLeft";
import ServicePageMainRight from "./ServicePageMainRight/ServicePageMainRight";
import "./servicepagemain.css"

export default function ServicePageMain(){
    return(
        <div className="service-page-main">
            <ServicePageMainLeft/>
            <ServicePageMainRight/>
        </div>
    )
}