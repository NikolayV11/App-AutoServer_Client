import { Link } from "react-router-dom";
import InputTextFrom from "../../InputForm/InputTextForm/InputTextForm";
import ButtonComponent from "../../ButtonComponent/ButtonComponent";
import { AuthUser, type LoginType } from "../AuthContent";
import { useState } from "react";
import type { UserLog } from "../../../DataType";
import { userLogin } from "../../../redux/Profile/userLog";
import { useDispatch } from "react-redux";
import type { AppDispatch, RootState } from "../../../redux/store";
import { useAppSelector } from "../../../redux/hooksRedux";


export default function LoginForm({setAuth}:LoginType){
    const user = useAppSelector((state: RootState) => state.user);
    const dispatch = useDispatch<AppDispatch>(); 
    const [Login, SetLogin] = useState<string>("");
    const [Password, SetPassword] = useState<string>("");

    const authLog:UserLog = {
        Email : Login,
        Password : Password
    }

    return(
        
        <div className="auth-form">
            <div style={{color : "#fff"}}>
                <p>{user.Id}</p>
                <p>{user.FirstName}</p>
                <p>{user.LastName}</p>
                <p>{user.Email}</p>
                <p>{user.Role}</p>
            </div>
            <div className="auth-form_header-title">
                <p>Вход в профиль</p>
            </div>
            <div className="auth-form_main">
                <InputTextFrom id={1} isActive text="login@mail.ru" title="Логин" value={Login} setValue={SetLogin} />
                <InputTextFrom id={2} isActive text="password" title="Пароль" type="password" value={Password} setValue={SetPassword} />
            </div>
            <div className="auth-form_footer">
                <div className="auth-form_footer-button">
                    <ButtonComponent title="Вход" setClick={()=>dispatch(userLogin(authLog))} />
                    <ButtonComponent setClick={()=>setAuth(AuthUser.Reg)} title="Регистрация"/>
                </div>
                <div className="auth-form_footer-help">
                    <p>Если забыли пароль или логин <br/>
                    то воспользуйтесь опцией <br/> востоновлением профиля</p>
                    <Link to={"/help"}>Востоновление профиля</Link>
                </div>
            </div>
        </div>
    )
}