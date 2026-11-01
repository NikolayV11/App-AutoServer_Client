import ServicePageHeader from "./ServicePageHeader/ServicePageHeader";
import ServicePageSteps from "./ServicePageSteps/ServicePageSteps";
import ServicePageMain from "./ServicePageMain/ServicePageMain";

export default function ServicePage(){
    return(
        <div className="service-page-content">
            <ServicePageHeader/>
            <ServicePageSteps/>
            <ServicePageMain/>
        </div>
    )
}