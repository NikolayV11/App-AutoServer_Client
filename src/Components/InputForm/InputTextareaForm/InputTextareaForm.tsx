import "./inputtextareaform.css"

interface bodyTextarea{
    text : string;
    title : string
    setComment : (value: string) => void;
}

export default function InputTextareaForm({text, title, setComment }:bodyTextarea){
    return(
        <div className="input-textarea-form">
            <label htmlFor={`${title}20`}>{title}</label>
            <textarea className="input-textarea-form_input" name="" id={`${title}20`}
            rows={5}
            maxLength={250}
            placeholder={text}
            onChange={e => setComment(e.target.value)}/>
        </div>
    )
}