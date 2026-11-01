import { useAppSelector } from "../../../redux/hooksRedux";

export default function ClientContent(){
     const { FirstName, LastName, Email, Role } = useAppSelector((state) => state.user);
    return(
        <div className="client-content">
            <p style={{color:"#fff"}}>Client content</p>
            <p> {FirstName} </p>
            <p> {LastName} </p>
            <p> {Email} </p>
            <p> {Role} </p>
        </div>
    )
}