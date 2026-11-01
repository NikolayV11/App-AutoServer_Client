import { arraylinksfooter } from "../../../DataType";
import FooterRightColumn from "./FooterRightColumn/FooterRightColumn";
import "./footerright.css"

export default function FooterRight(){
    return(
        <div className="footer-right">
            {arraylinksfooter.map(l => FooterRightColumn(l))}
        </div>
    )
}