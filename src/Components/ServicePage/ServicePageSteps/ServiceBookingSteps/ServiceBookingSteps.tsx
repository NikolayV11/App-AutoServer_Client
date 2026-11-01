import type { recordingStepsService } from "../../../../DataType"
import "./servicebookingsteps.css";

export default function ServiceBookingSteps({numberSteps, status, title, description}:recordingStepsService){
    return(
        <div className="service-booking-steps">
            <p className={`service-booking-steps_number ${status ? "active_steps" : ""}`}>{numberSteps}</p>
            <div className="service-booking-steps_main">
                <p className="service-booking-steps_main-title">{title}</p>
                <p className="service-booking-steps_main-description">{description}</p>
            </div>
        </div>
    )
}