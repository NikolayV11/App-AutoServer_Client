import { BiWind } from "react-icons/bi"; 
import { FaCompactDisc } from "react-icons/fa"; 
import { BiDisc } from "react-icons/bi"; 
import { BsCpu } from "react-icons/bs"; 
import { FaOilCan, FaWrench } from "react-icons/fa"; 
import type { IconType } from "react-icons";
import { GiCarWheel } from "react-icons/gi";
import { SlEnergy } from "react-icons/sl";

const iconMapService: Record<string, IconType> = {
    "oil" : FaOilCan,
    "service" : FaWrench,
    "wheels" : GiCarWheel,
    "cpu" : BsCpu,
    "disc" : BiDisc,
    "brakes" : FaCompactDisc,
    "wind" : BiWind,
    "energy" : SlEnergy
}

enum nameIconService{
    Oil = "oil",
    Service = "service",
    Wheels = "wheels",
    Cpu = "cpu",
    Disc = "disc",
    Brakes = "brakes",
    Wind = "wind",
    Energy = "energy"
}

function getIconByName(name: nameIconService) : IconType{
    return iconMapService[name] || FaWrench
}

interface serviceCard {
    img : IconType;
    numberCard : number;
    title : string;
    description : string;
    price : number;
    link : string;
} 

const arrayServiceCard : serviceCard[] = [
    {
        img : getIconByName(nameIconService.Oil),
        numberCard : 1,
        title : "Замена масла и фильтров",
        description : "Масло, масляный, воздушный и салонный фильтры — 30 минут и вы снова в пути.",
        price : 1500,
        link : "/service"
    }, {
        img : getIconByName(nameIconService.Cpu),
        numberCard : 2,
        title : "Компьютерная диагностика",
        description : "Считываем ошибки со всех блоков и объясняем, что действительно нужно ремонтировать.",
        price : 2000,
        link : "/service"
    },{
        img : getIconByName(nameIconService.Disc),
        numberCard : 3,
        title : "Шиномонтаж и балансировка",
        description : "Смена колёс на стенде, правка дисков и сезонное хранение шин на складе.",
        price : 3200,
        link : "/"
    },{
        img : getIconByName(nameIconService.Brakes),
        title : "Тормозная система",
        numberCard : 4,
        description : "Колодки, диски, суппорты и тормозная жидкость с проверкой на стенде.",
        price : 4500,
        link : "/"
    }, {
        img : getIconByName(nameIconService.Wind),
        numberCard : 5,
        title : "Подвеска и рулевое",
        description : "Ищем источник стуков, меняем амортизаторы, рычаги, опоры и тяги.",
        price : 3900,
        link : "/"
    } , {
        img : getIconByName(nameIconService.Energy),
        numberCard : 6,
        title : "Электрика и АКБ",
        description : "Ищем утечки тока, ремонтируем проводку, проверяем и меняем аккумулятор.",
        price : 1800,
        link : "/"
    }
]

export {
    iconMapService as iconMap, 
    nameIconService, getIconByName, 
    arrayServiceCard, type serviceCard}