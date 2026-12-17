import { useId, useState } from 'react'
import Select, { type MultiValue } from 'react-select'

interface Option {
    value: string
    label: string
}

interface DropdownFilterProps {
    label: string;
    options: string[];
    onChange: (selected: string[]) => void;
}

function DropdownFilter({ label, options, onChange }: DropdownFilterProps) {
    const inputId = useId();
    const [selected, setSelected] = useState<MultiValue<Option>>([]);

    const selectOptions: Option[] = options.map(o => ({ value: o, label: o }));

    const handleChange = (vals: MultiValue<Option>) => {
        setSelected(vals);
        onChange(vals.map(v => v.value));   // report the selection
    };

    return (
        <div className="dropdown-filter">
            <label className="drop" htmlFor={inputId}>{label}</label>
            <Select<Option, true>
                inputId={inputId}
                isMulti
                options={selectOptions}
                value={selected}
                onChange={handleChange}
                closeMenuOnSelect={false}
                classNamePrefix="filter"
                placeholder={`Select ${label.toLowerCase()}...`}
            />
        </div>
    );
}

export default DropdownFilter;
