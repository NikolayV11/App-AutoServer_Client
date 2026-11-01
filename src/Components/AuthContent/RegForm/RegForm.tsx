import InputTextFrom from "../../InputForm/InputTextForm/InputTextForm";
import ButtonComponent from "../../ButtonComponent/ButtonComponent";
import {type LoginType, AuthUser } from "../AuthContent";

export default function RegForm({setAuth}:LoginType){
    return(
        <div className="auth-form">
            <div className="auth-form_header-title">
                <p>Регистрация</p>
            </div>
            <div className="auth-form_main">
                <InputTextFrom id={11} isActive text="Иванов" title="Фамилия"/>
                <InputTextFrom id={12} isActive text="Иван" title="Имя"/>
                <InputTextFrom id={1} isActive text="login@mail.ru" title="Логин"/>
                <InputTextFrom id={2} isActive text="password" title="Пароль" type="password" classList="s"/>
            </div>
            <div className="auth-form_footer">
                <div className="auth-form_footer-button">
                    <ButtonComponent title="Регистрация"/>
                    <ButtonComponent setClick={()=>setAuth(AuthUser.Login)} title="Вход"/>
                </div>
            </div>
        </div>
    )
}