import "./buttoncomponent.css"

interface buttonComponent{
    title : string;
    classList? : string;
    setClick? : () => void
}

export default function ButtonComponent({title, classList, setClick} : buttonComponent){
    return(
        <button className={`${classList ? classList : ""} button-component `} onClick={setClick}>{title}</button>
    )
}