import FooterBrand from "./FooterBrand/FooterBrand";
import FooterRight from "./FooterRight/FooterRight";
import "./footer.css"

export default function Footer(){
    return(
        <>
            <div className="footer">
                <div className="content-block">
                    <div className="footer-block">
                        <div className="footer-block_left">
                            <FooterBrand/>
                        </div>
                        <div className="footer-block_right">
                            <FooterRight/>
                        </div>
                    </div>                    
                </div>                
            </div>
        </>
    )
}