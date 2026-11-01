import React from "react";

// Универсальный интерфейс для опций
export interface SelectOption {
  value: string; // Сюда передаем ID (строку)
  label: string; // То, что увидит пользователь в списке
}

interface UniversalSelectProps {
  label?: string;
  options: SelectOption[];
  selectedValue: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}
export default function UniversalSelectCard({
  label,
  options,
  selectedValue,
  onChange,
  disabled = false,
}: UniversalSelectProps){
    return (
    <div style={{ display: "flex", flexDirection: "column", gap: "4px", marginBottom: "12px" }}>
      {label && <label style={{ fontSize: "14px", fontWeight: "bold" }}>{label}</label>}
      <select
        value={selectedValue}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled || options.length === 0}
        style={{ padding: "8px", borderRadius: "4px", fontSize: "16px" }}
      >
        <option value="">-- Выберите --</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}