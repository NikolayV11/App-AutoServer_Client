import InputTextFrom from "../../../../InputForm/InputTextForm/InputTextForm";
import SelectCarHeader from "../ServiceCardHeader/SelectCardHeader";
import SelectCarModule from "./SelectCarModule/SelectCarModule";
import "./selectioncar.css"
export default function SelectionCar(){
    return(
        <div className="selection-car-block">
            <SelectCarHeader numCard={2} titleCard="Данные автомобиля" />
            <div className="selection-car-block_main">
                <SelectCarModule Loading={true} title="марка"/>
                <SelectCarModule Loading={false} title="модель"/>
                <SelectCarModule Loading={false} title="год выпуска"/>
                <InputTextFrom id={1} isActive={false} title="гос. номер" text="A 123 BC 174" />
            </div>
        </div>
    )
}