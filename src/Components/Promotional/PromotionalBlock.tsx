import InfoCard from "./InfoCard/InfoCard";
import SwiperBlock from "./SwiperBlock/SwiperBlock";
import "./promotionblock.css"
export default function PromotionalBlock(){
    return(
        <div className="promotional-block">
            <InfoCard/>
            <SwiperBlock/>
        </div>
    )
}