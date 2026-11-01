import { useId } from "react";
import "./inputtextform.css"

interface TextInput{
    id?: number;
    isActive? : boolean;
    title : string;
    text : string;
    type? : string;
    classList? : string
    value? : string;
    setValue? : (value:string)=> void
    children?: React.ReactNode;
}
export default function InputTextFrom({isActive = true, text, title, type = "text", classList, value,children, setValue}:TextInput){
    const id = useId();
     const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (setValue) {
            setValue(e.target.value);
        }
    };
    return(
        <div className={classList ? `${classList} input-text-form` : "input-text-form"}>
            <label htmlFor={id}>{title}</label>
            <input type={type} value={value} onChange={handleChange} name="" id={id} placeholder={text} disabled={!isActive}>{children}</input>
        </div>
    )
}