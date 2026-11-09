import { useState } from "react"
import type { optionSelect } from "../../../../../DataType"
import ButtonComponent from "../../../../ButtonComponent/ButtonComponent"
import InputTextFrom from "../../../../InputForm/InputTextForm/InputTextForm"
import SelectComponent from "../../../../SelectComponent/SelectComponent"

import "./updatecar.css"
export default function UpdateCar(){
    const [value, setValue] = useState<string>("");
    const [model, setModel] = useState<string>("");
    return(
        <div className="update-car">
            <div className="update-car_form">
                <p>Добовление модели</p>
                <SelectComponent name="CarSelect" title="Car" description="Выберете производителя" loading={true} options={op} value={value} setValue={setValue}/>
                <InputTextFrom value={model}  setValue={setModel} text="Видите модель" type="text" title="Модель"/>
                <InputTextFrom title="Поколение" text="не обезательно" type="number" />
                <div className="update-car_form-data">
                    <InputTextFrom title="Начало производства" text="год" type="number" />
                    <InputTextFrom title="Конуц производства" text="год" type="number" />
                </div>
                <ButtonComponent title="Сохранить"/>
                <p className="info_message-error">message</p>
                <p> {value} </p>
            </div>

        </div>
    )
}

const op: optionSelect<string>[] =[{
    title : "BMV",
    disabled : true,
    value : "543425-543tdr-grdg45yt45gerwfet43t34t43t-4erwtgr-sdg-drshg-rth45w"
},
{
    title : "Volvo",
    disabled : true,
    value : "42ws-34234sg-g34fsd-46th7-hgj5g"
}] 