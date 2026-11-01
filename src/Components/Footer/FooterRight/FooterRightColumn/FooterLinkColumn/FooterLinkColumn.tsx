import { Link } from "react-router-dom"
import type { linksFooter } from "../../../../../DataType"
import "./footerlinkcolumn.css"

export default function FooterLinkColumn({title, type, link}:linksFooter){
    const target = type == "address" ? "_blank" : "";
    const linkType = type == "address" ? "" : type;
    return(
        <Link className="footer_link_column" to={`${linkType}${link}`} target={target} 
  rel="noopener noreferrer">{title}</Link>
    )
}