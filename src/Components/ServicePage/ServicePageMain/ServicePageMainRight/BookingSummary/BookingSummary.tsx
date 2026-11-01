import "./bookingsummary.css"

export default function BookingSummary(){
    return(
        <div className="booking-summary">
            <div className="booking-summary_header">
                <p>Итоговая сводка</p>
            </div>
            <div className="booking-summary_main">
                <div className="booking-summary_main-service">
                    <p className="title">УСЛУГА</p>
                    <p className="description">Компьютерная диагностика</p>
                </div>
                <div className="booking-summary_main-car">
                    <p className="title">АВТОМОБИЛЬ</p>
                    <p className="description">Toyota Camry, 2018</p>
                </div>
                <div className="booking-summary_main-data">
                    <p className="title">ДАТА И ВРЕМЯ</p>
                    <p className="description">24.02.2025, 11:00–13:00</p>
                </div>
                <div className="booking-summary_main-price">
                    <p className="title">ОРИЕНТИР СТОИМОСТИ</p>
                    <p className="description">от 2 000 ₽</p>
                </div>
            </div>
            <div className="booking-summary_footer">
                <p>
                    Итоговую стоимость мастер назовёт после осмотра — смету согласуем до начала работ.
                </p>
            </div>
        </div>
    )
}