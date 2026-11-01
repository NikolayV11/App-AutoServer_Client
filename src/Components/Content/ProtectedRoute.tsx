import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../../redux/hooksRedux"; // ваш хук

export default function ProtectedRoute(path: string) {
    const { Id } = useAppSelector((state) => state.user);

    // Если Id есть — разрешаем пройти дальше (Outlet)
    // Если Id пустой — отправляем на страницу авторизации
    return Id ? <Outlet /> : <Navigate to={`${path}`} replace />;
}
