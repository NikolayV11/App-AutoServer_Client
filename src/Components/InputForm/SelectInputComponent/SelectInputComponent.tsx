import { useId } from "react";
import type { optionSelect } from "../../../DataType";
import "./selectinputcomponent.css"
// Интерфейс остается почти таким же, но убираем ненужный для инпута placeholder
interface SelectInputProps {
    name: string;
    title: string;
    loading: boolean;
    value: string;
    setValue: (value: string) => void;
    options: optionSelect[];
}

export default function SelectInputComponent({ name, title, loading, value, setValue, options }: SelectInputProps) {
    const id = useId();
    const listId = `${id}-list`;

    return (
        <div className="select-input-component">
            <label htmlFor={id}>{title}</label>
            
            <input
                id={id}
                type="text"
                name={name}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                disabled={!loading}
                list={listId} // Связываем инпут со списком datalist
                placeholder="Выберите из списка или введите свой текст..."
                className="select-input-element"
            />
            <datalist id={listId}>
                {options.map((item) => (
                    <option key={String(item.value)} value={String(item.title)} />
                ))}
            </datalist>
        </div>
    );
}
