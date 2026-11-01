import { Link } from "react-router-dom"
import "./logo.css"
export default function Logo(){
    return(
        <>
            <Link to="/" className="logo_block">
                    <div className="logo_img">
                        <img src="/public/Logo.svg" alt="Логотип" />
                    </div>
                    <div className="logo_text">
                        <p className="logo_title">МОТОР-ПРО</p>
                        <p className="logo_subtitle">АВТОСЕРВИС</p>
                    </div>
            </Link>
        </>
    )
}