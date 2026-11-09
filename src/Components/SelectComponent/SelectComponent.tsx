import { useId } from "react"
import type { optionSelect } from "../../DataType";
import "./selectcomponent.css"
interface selectComponent {
    name : string;
    title : string;
    description : string;
    loading : boolean;
    value : string;
    placeholder?: string;
    className? : string;
    setValue : (value : string) => void;
    options : optionSelect[]
}

export default function SelectComponent(
    {name, title, description, loading, value, placeholder, className, setValue, options} : selectComponent){
    const id = useId();

    return(
        <div className={`select-component ${className}`}>
            <label id={id} >{title}</label>
            <select id={id}
            name={name}
            value={value}
            onChange={(e)=>setValue(e.target.value)}
            disabled={!loading}
            >
                <option value="" disabled hidden>{placeholder || `---${description}---`}</option>
                {
                options.map(
                    (date)=>
                    <option value={date.value} disabled={!date.disabled}>{date.title}</option>
                    )}
            </select>
        </div>
    )
}