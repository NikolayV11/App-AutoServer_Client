import { FaTelegramPlane } from "react-icons/fa"; 
import { ImWhatsapp } from "react-icons/im"; 
import { SlSocialVkontakte } from "react-icons/sl"; 
import { AiOutlineYoutube } from "react-icons/ai"; 
import { AiOutlineInstagram } from "react-icons/ai"; 
import type { IconType } from "react-icons";
import { MaxIcon } from "./MaxIcon";

const iconMapSocial : Record<string, IconType> = {
    "telegram" : FaTelegramPlane,
    "instagram" : AiOutlineInstagram,
    "youtube" : AiOutlineYoutube,
    "vk" : SlSocialVkontakte,
    "max" : MaxIcon,
    "whatsapp" : ImWhatsapp
}

enum nameIconSocial{
    Telegram = "telegram",
    Instagram = "instagram",
    YouTube = "youtube",
    VK = "vk",
    MAX = "max",
    WhatsApp = "whatsapp"
}

function getIconSocialByName(name : nameIconSocial) : IconType {
    return iconMapSocial[name]
}

interface SocialLink {
    img : IconType;
    title : string;
    link : string;
}

const arraySocialLink : SocialLink[] = [
    {
        img : getIconSocialByName(nameIconSocial.Telegram),
        title : nameIconSocial.Telegram,
        link : "https://web.telegram.org/"
    },
    {
        img : getIconSocialByName(nameIconSocial.Instagram),
        title : nameIconSocial.Instagram,
        link : "https://web.telegram.org/"
    },
    {
        img : getIconSocialByName(nameIconSocial.YouTube),
        title : nameIconSocial.YouTube,
        link : "https://www.youtube.com/"
    }
]

export {
    iconMapSocial, nameIconSocial, 
    getIconSocialByName,type SocialLink , 
    arraySocialLink}