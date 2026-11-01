/*
import "./inputdataform.css";
import { useState } from "react";
import DatePicker, { registerLocale } from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css"; 
import { ru } from "date-fns/locale/ru";

// Регистрируем локализацию, чтобы работал проп locale="ru"
registerLocale("ru", ru);

export default function InputDataForm() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  // 1. ОПРЕДЕЛЯЕМ ГРАНИЦЫ МЕСЯЦА (например, только Ноябрь 2026 года)
  const minAvailableDate = new Date(2026, 10, 1); // 1 Ноября (в JS месяцы идут с 0, поэтому 10 - это Ноябрь)
  const maxAvailableDate = new Date(2026, 10, 30); // 30 Ноября

  // 2. СПИСОК ПРАЗДНИКОВ (в формате YYYY-MM-DD для простоты сравнения)
  const holidays = [
    "2026-11-04", // День народного единства
    "2026-11-26"  // Любой другой праздничный день
  ];

  // Функция-фильтр: запрещает Воскресенья (0), Понедельники (1) и Праздники
  const isWorkingDay = (date: Date) => {
    const day = date.getDay();
    
    // Переводим текущую проверяемую дату в формат YYYY-MM-DD с учетом локального часового пояса
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const dayOfMonth = String(date.getDate()).padStart(2, '0');
    const formattedDate = `${year}-${month}-${dayOfMonth}`;

    // Проверяем: не ВС, не ПН и даты нет в списке праздников
    return day !== 0 && day !== 1 && !holidays.includes(formattedDate);
  };

  return (
    <div className="calendar-wrapper">
      <h3 style={{ marginBottom: "10px", fontSize: "16px", color: "var(--color-text-h)" }}>
        Выберите дату визита:
      </h3>
      
      <DatePicker
        className="calendar-wrapper_calendar"
        selected={selectedDate}
        onChange={(date: Date | null) => setSelectedDate(date)}
        dropdownMode="scroll"
        filterDate={isWorkingDay} 
        // 3. ОГРАНИЧЕНИЕ НА МЕСЯЦ
        minDate={minAvailableDate} // Раньше этой даты выбрать нельзя
        maxDate={maxAvailableDate} // Позже этой даты выбрать нельзя
        
        inline                    
        locale="ru"
        dateFormat="dd.MM.yyyy"
      />

      {selectedDate && (
        <p style={{ marginTop: "10px", color: "green" }}>
          Выбранная дата: {selectedDate.toLocaleDateString("ru-RU")}
        </p>
      )}
    </div>
  );
}
*/
import "./inputdataform.css";
import { useState, forwardRef } from "react";
import DatePicker, { registerLocale } from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { ru } from "date-fns/locale/ru";

registerLocale("ru", ru);

// 1. Кастомный инпут принимает стандартный onClick от библиотеки
const CustomDateInput = forwardRef<HTMLButtonElement, any>(({ value, onClick }, ref) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation(); // ВАЖНО: Останавливаем всплытие, чтобы клик не считался кликом "outside"
    if (onClick) onClick(e);
  };

  return (
    <button 
      className="custom-calendar-input" 
      onClick={handleClick} // Используем обертку с остановкой всплытия
      ref={ref} 
      type="button"
    >
      <svg className="calendar-icon" viewBox="0 0 24 24" fill="none" xmlns="http://w3.org">
        <path d="M19 4H5C3.89543 4 3 4.89543 3 6V20C3 21.1046 3.89543 22 5 22H19C20.1046 22 21 21.1046 21 20V6C21 4.89543 20.1046 4 19 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 2V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 2V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3 10H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <span className="calendar-value">{value}</span>
    </button>
  );
});

export default function InputDataForm() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());

  // Ограничения
  const minAvailableDate = new Date();
  const maxAvailableDate = new Date(2026, 10, 30);
  const holidays = ["2026-02-23"];

  const isWorkingDay = (date: Date) => {
    const day = date.getDay();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const dayOfMonth = String(date.getDate()).padStart(2, '0');
    const formattedDate = `${year}-${month}-${dayOfMonth}`;

    return day !== 0 && day !== 1 && !holidays.includes(formattedDate);
  };

  return (
    <div className="calendar-field-container">
      <label htmlFor="in1" className="calendar-field-label">ДАТА ВИЗИТА</label>
      
      <DatePicker
        selected={selectedDate}
        onChange={(date: Date | null) => setSelectedDate(date)}
        dropdownMode="scroll"
        filterDate={isWorkingDay} 
        minDate={minAvailableDate} 
        maxDate={maxAvailableDate} 
        locale="ru"
        dateFormat="dd.MM.yyyy"
        id="in1"
        // inline={true}
        // 2. Убираем свойства open, onClickOutside и onFocus — библиотека теперь сама всё делает стабильно
        customInput={<CustomDateInput />}
      />
      <p>{selectedDate?.toLocaleDateString("ru-RU")}</p>
    </div>
  );
}
