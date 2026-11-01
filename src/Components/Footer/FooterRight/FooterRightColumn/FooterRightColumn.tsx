import type { linksColumn } from "../../../../DataType";
import FooterLinkColumn from "./FooterLinkColumn/FooterLinkColumn";
import "./footerrightcolumn.css"

export default function FooterRightColumn({title, arrayLinks}:linksColumn){
    return(
            <nav className="footer-right-column">
                <ul className="footer-right-column_title">{title}</ul>
                {arrayLinks.map(l => <li className="footer-right-column_link">{FooterLinkColumn(l)}</li>)}
            </nav>
    )
}