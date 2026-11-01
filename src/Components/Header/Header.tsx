import Login from "./Nav/Login";
import Logo from "./Nav/Logo";
import MenuServices from "./Nav/MenuServices";
import "./header.css"

export default function Header(){
    return (
    <>
        <div className="header">
            <div className="content-block">
                <div className="header_content">
                    <Logo/>
                    <MenuServices/>
                    <Login/>
                </div>
            </div>
        </div>
    </>)
}