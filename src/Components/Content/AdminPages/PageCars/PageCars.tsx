import ButtonComponent from "../../../ButtonComponent/ButtonComponent";
import InputTextFrom from "../../../InputForm/InputTextForm/InputTextForm";
import "./pagecars.css"
import UpdateCar from "./UpdateCar/UpdateCar";
export default function PageCars(){
    return (
        <div className="page_profile-main">
            <div className="block-car_add">
                <div className="block-car_add-form">
                    <InputTextFrom text="Назвыние производителя" title="Создать производитель"/>
                    <ButtonComponent title="Сохранить"/>
                </div>
                <p className="info_message-saved">massage</p>
            </div>
            <div className="block-car_update">
                <UpdateCar/>
            </div>
        </div>
    )
}