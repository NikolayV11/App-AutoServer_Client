import SelectCarHeader from "../ServiceCardHeader/SelectCardHeader"
import "./serviceselection.css"
export default function ServiceSelection(){

    return(
        <div className="service-selection">
            <SelectCarHeader numCard={1} titleCard="Выбирите усдугу"/>
            <div className="service-selection-block">
                <button className="service-selection-block_button">Компьютерная диагностика</button>
                <button className="service-selection-block_button">Замена масла и фильтров</button>
                <button className="service-selection-block_button">Шиномонтаж</button>
                <button className="service-selection-block_button">Тормозная система</button>
                <button className="service-selection-block_button">Подвеска и рулевое</button>
                <button className="service-selection-block_button">Другое</button>
            </div>
        </div>
    )
}