import "./servicepageheader.css"
export default function ServicePageHeader(){
    return(
        <div className="service-page-header">
            <p className="service-page-header_title">Запись на ремонт</p>
            <p className="service-page-header_description">
                Заполните шаги — мастер перезвонит в течение 15 минут и подтвердит время визита. Регистрация и предоплата не нужны.
            </p>
        </div>
    )
}