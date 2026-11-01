import { useDispatch } from 'react-redux';
import './App.css'
import Content from './Components/Content/Content'
import Footer from './Components/Footer/Footer'
import Header from './Components/Header/Header'
import { useAppSelector } from './redux/hooksRedux';
import { authProfileInfo } from './redux/Profile/user';
import type { AppDispatch } from './redux/store';
import { useEffect } from 'react';

function App() {
   const dispatch = useDispatch<AppDispatch>();
   const {isAuthChecked} = useAppSelector(state=> state.authStatusProfile)
    
    // Достаем флаг загрузки, чтобы не показывать интерфейс раньше времени
    // (Для этого в стейт юзера полезно добавить поле isLoading, но можно и без него)
    // const user = useAppSelector((state) => state.user);

    useEffect(() => {
        // ЭТОТ КОД СРАБОТАЕТ СТРОГО ПРИ СТАРТЕ ПРИЛОЖЕНИЯ
        dispatch(authProfileInfo());
    }, [dispatch]); // Пустой массив или [dispatch] означает: выполни один раз при запуске

      if (!isAuthChecked) {
        return (
            <div style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100vw",
              height: "100vh",
              color: "#fff"
            }}>
                Загрузка системы автосервиса...
            </div>
        )
    } return (
        <>
            <Header/>
            <Content/>
            <Footer/>
        </>
    )
}

export default App
