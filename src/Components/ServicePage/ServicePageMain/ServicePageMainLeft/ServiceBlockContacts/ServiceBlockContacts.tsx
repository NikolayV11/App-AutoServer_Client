import { useState } from "react"
import InputTextareaForm from "../../../../InputForm/InputTextareaForm/InputTextareaForm"
import InputTextFrom from "../../../../InputForm/InputTextForm/InputTextForm"
import SelectCarHeader from "../ServiceCardHeader/SelectCardHeader"
import "./serviceblockcontacts.css"

export default function ServiceBlockContacts(){
    const [CommentValue, SetCommentValue] = useState<string>("");
    return(
        <div className="service-block-contacts">
            <SelectCarHeader numCard={4} titleCard="Контактные данные" />
            <div className="service-block-contacts_main">
                <div className="service-block-contacts_main-user_data">
                    <InputTextFrom id={12} text="Иван Петров" title="Имя и фамилию" isActive={true}/>
                    <InputTextFrom id={21} text="+7 (916) 555-24-18" title="Телефон" isActive={true}/>
                </div>
                <div className="service-block-contacts_main-user_comment">
                    <InputTextareaForm text="Опишите проблемы и симптомы" title="Коментарий"  setComment={SetCommentValue}/>
                </div>
                <div className="service-block-contacts_footer">
                    <button>Записатся на обслуживание</button>

                    <span>Спасибо! Мы свяжемся с вами в течение 15 минут.</span>
                    <p style={{display:"none"}}>{CommentValue}</p>
                    <p>Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных.</p>
                </div>
            </div>
        </div>
    );
};