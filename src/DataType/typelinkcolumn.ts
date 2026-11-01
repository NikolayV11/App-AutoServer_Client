interface linksFooter {
    title : string,
    type : string,
    link : string
}

interface linksColumn{
    title : string,
    arrayLinks : linksFooter[]
}

const arraylinksfooter : linksColumn[] = [
    {
        title : "Услуги",
        arrayLinks : [
            {
            title : "Замена масла",
            type : "",
            link : "/"
        },   {
            title : "Компьютерная диагностика",
            type : "",
            link : "/"
        },   {
            title : "Шиномонтаж",
            type : "",
            link : "/"
        },   {
            title : "Тормозная система",
            type : "",
            link : "/"
        },   {
            title : "Подвеска и рулевое",
            type : "",
            link : "/"
        }
    ]
    }, {
        title : "КОМПАНИЯ",
        arrayLinks : [
            {
            title : "О сервисе",
            type : "",
            link : "/"
        },   {
            title : "Мастера",
            type : "",
            link : "/"
        },   {
            title : "Отзывы",
            type : "",
            link : "/"
        },   {
            title : "Вакансии",
            type : "",
            link : "/"
        }
    ]
    }, {
        title : "КОНТАКТЫ",
        arrayLinks : [
            {
            title : "+7 (495) 123-45-67",
            type : "tel:",
            link : "+74951234567"
        },   {
            title : "service@motor-pro.ru",
            type : "mailto:",
            link : "service@motor-pro.ru"
        },   {
            title : "Москва, ул. Автозаводская, 18",
            type : "address",
            link : "https://yandex.ru/maps/-/CXBWA46T"
        },   {
            title : "Пн–Сб 09:00–21:00",
            type : "",
            link : "/"
        }
    ]
    }
]

export {arraylinksfooter,type linksColumn,type linksFooter}