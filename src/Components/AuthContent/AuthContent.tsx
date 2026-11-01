import { useEffect, useState, type JSX } from "react";
import { useNavigate } from "react-router-dom";
import LoginForm from "./LoginForm/LoginForm";
import RegForm from "./RegForm/RegForm";
import "./authcontent.css";
import { useAppSelector } from "../../redux/hooksRedux";

enum AuthUser {
    Login,
    Reg
}

interface LoginType {
    setAuth: (value: AuthUser) => void;
}

export default function AuthContent() {
    const navigate = useNavigate();
    const [authType, setAuthType] = useState<AuthUser>(AuthUser.Login);
    const { Id } = useAppSelector((state) => state.user);

    const renderForm = (value: AuthUser): JSX.Element | null => {
        if (value === AuthUser.Login) {
            return <LoginForm setAuth={setAuthType} />;
        }
        if (value === AuthUser.Reg) {
            return <RegForm setAuth={setAuthType} />;
        }
        return null;
    };

    useEffect(() => {
        if (Id) {
            navigate("/profile", { replace: true }); 
        }
    }, [Id, navigate]); // Добавляем зависимости, чтобы хук следил за изменениями

    return (
        <div className="auth-content">
            {renderForm(authType)}
        </div>
    );
}

export { AuthUser, type LoginType };
