import { useState } from 'react'
import DynamicSelect from 'react-dynamic-select'

// Your wrapper (as in your snippet)
interface Option {
    value: string
    label: string
}

interface MySelectProps {
    options: Option[]
    selectedValue: Option | string[] | null
    onChange: (value: any) => void
}

const MySelect = ({ options, selectedValue, onChange }: MySelectProps) => (
    <DynamicSelect options={options} value={selectedValue} onChange={onChange} multiple/>
)


interface DropdownFilterProps {
    label: string;
    options: string[];
    onChange: (selected: string[]) => void;
}

function DropdownFilter({ label, options, onChange }: DropdownFilterProps) {
    const [selected, setSelected] = useState<string[]>([]);

    const selectOptions: Option[] = options.map(o => ({ value: o, label: o }));

    const handleChange = (vals: unknown) => {
        const values: string[] = Array.isArray(vals)
            ? vals.map(v => (typeof v === "object" && v !== null ? v.value : v))
            : [];
        setSelected(values);
        onChange(values);   // report the selection
    };

    return (
        <div>
            <label className="drop">{label}</label>
            <MySelect options={selectOptions} selectedValue={selected} onChange={handleChange} />
        </div>
    );
}

export default DropdownFilter;
