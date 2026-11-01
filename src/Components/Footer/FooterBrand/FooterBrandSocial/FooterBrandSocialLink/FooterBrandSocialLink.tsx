import { Link } from "react-router-dom";
import type { SocialLink } from "../../../../../DataType";
import "./footerbrandsociallink.css"
export default function FooterBrandSocialLink({img : IconLink, title: name, link}:SocialLink){
    return(
    <Link className="social-link" to={link} target="_blank" rel="noopener noreferrer">
        <IconLink className="social-link_svg" title={name}/>
    </Link>)
}