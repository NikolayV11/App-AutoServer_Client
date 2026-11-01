import { Link } from "react-router-dom"
import FooterBrandSocial from "./FooterBrandSocial/FooterBrandSocial"
import "./footerbrand.css";

export default function FooterBrand(){
    return(
        <div className="footer-brand">
            <div className="footer-brand_top">
                <Link className="footer-brand_top-link" to="/">
                    <div className="footer-brand_top-link-logo">
                        <img src="/public/Logo.svg" alt="logo" />
                    </div>
                    <p>МОТОР-ПРО</p>
                </Link>
            </div>
            <div className="footer-brand_info">
                <p>
                    Ремонт и обслуживание автомобилей с 2008 года. Честные цены, гарантия на работы и запчасти.
                </p>
            </div>
            <div className="footer-brand_bottom">
                <FooterBrandSocial/>
            </div>
        </div>
    )
}