import { useState } from "react";
import "./selectormodule.css"
interface LoadingSelect{
    Loading : boolean;
    title : string;
}
export default function SelectCarModule({Loading, title}:LoadingSelect){
       const [selectedValue, setSelectedValue] = useState("");
    return(
        <div className="select-car-module">
            <label htmlFor={`${title}23`}>{title}</label>
            <select 
            name="n" 
            id={`${title}23`} 
            disabled={Loading}
            value={selectedValue}
            onChange={(e) => setSelectedValue(e.target.value)}
            >
                <option value="" disabled hidden>
                    -- выбирите {title} --
                </option>
                <option value="1">
                    1
                </option>
                <option value="2" disabled={true}>
                    2
                </option>
            </select>            
        </div>
    )
}