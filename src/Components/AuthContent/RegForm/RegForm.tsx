import InputTextFrom from "../../InputForm/InputTextForm/InputTextForm";
import ButtonComponent from "../../ButtonComponent/ButtonComponent";
import {type LoginType, AuthUser } from "../AuthContent";
import { useState } from "react";
import type { UserReg } from "../../../DataType";
import { useAppDispatch } from "../../../redux/hooksRedux";
import { UserRegister } from "../../../redux/Profile/userReg";

export default function RegForm({setAuth}:LoginType){
    const [FirstName, SetFirstName] = useState<string>("")
    const [LastName, SetLastName] = useState<string>("")
    const [Email, SetEmail] = useState<string>("")
    const [Password, SetPassword] = useState<string>("")

    const dispatch = useAppDispatch()

    const RegUser: UserReg ={
        FirstName : FirstName,
        LastName : LastName,
        Email : Email,
        Password : Password
    }

    return(
        <div className="auth-form">
            <div className="auth-form_header-title">
                <p>Регистрация</p>
            </div>
            <div className="auth-form_main">
                <InputTextFrom id={11} isActive text="Иванов" title="Фамилия" value={FirstName} setValue={SetFirstName}/>
                <InputTextFrom id={12} isActive text="Иван" title="Имя" value={LastName} setValue={SetLastName}/>
                <InputTextFrom id={1} isActive type="email" text="login@mail.ru" title="Почта" value={Email} setValue={SetEmail}/>
                <InputTextFrom id={2} isActive text="password" title="Пароль" type="password" classList="s" value={Password} setValue={SetPassword}/>
            </div>
            <div className="auth-form_footer">
                <div className="auth-form_footer-button">
                    <ButtonComponent title="Регистрация" setClick={()=>dispatch(UserRegister(RegUser))}/>
                    <ButtonComponent setClick={()=>setAuth(AuthUser.Login)} title="Вход"/>
                </div>
            </div>
        </div>
    )
}