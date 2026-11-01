import { recordingStepsList } from "../../../DataType";
import ServiceBookingSteps from "./ServiceBookingSteps/ServiceBookingSteps";
import "./servicepagesteps.css"

export default function ServicePageSteps(){
    return(<div className="service-page-steps">
        {recordingStepsList.map(i => ServiceBookingSteps(i))}
    </div>)
}