import { arraySocialLink } from "../../../../DataType"
import "./footerbrandsocial.css"
import FooterBrandSocialLink from "./FooterBrandSocialLink/FooterBrandSocialLink"

export default function FooterBrandSocial(){
    return(
        <div className="footer-brand-social">
            {arraySocialLink.map(l => FooterBrandSocialLink(l))}
        </div>
    )
}