import InputDataForm from "../../../../InputForm/InputDataForm/InputDataForm";
import TimeSelectionButton from "../../../../InputForm/TimeSelectionButton/TimeSelectionButton";
import SelectCarHeader from "../ServiceCardHeader/SelectCardHeader";

import "./servicetimeselection.css"

export default function ServiceTimeSelection(){
    return(
        <div className="service-time-selection">
            <SelectCarHeader numCard={3} titleCard="Дата и удобное время"/>
            <div className="service-time-selection_main">
                <InputDataForm />
                <p>Выбор свободного времени</p>
                <div className="service-time-selection_main-button">
                    <TimeSelectionButton/>
                    <TimeSelectionButton/>
                    <TimeSelectionButton/>
                    <TimeSelectionButton/>
                </div>
            </div>
        </div>
    )
}