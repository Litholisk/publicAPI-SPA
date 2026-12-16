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
    options: string[];
    setFilter: (value: string[]) => void
}

async function DropdownFilter({options, setFilter}: DropdownFilterProps) {
    const [selected, setSelected] = useState<Option | string[] | null>(null)
    const [isLoading, setIsLoading] = useState<boolean>();

    const optionsValue = await options;
    const selectOptions: Option[] = options.map((o) => ({ value: o, label: o }))

    const handleChange = (vals: any) => {
        const values: string[] = Array.isArray(vals)
            ? vals.map((v) => (typeof v === 'object' && v !== null ? v.value : v))
            : []
        setSelected(values)
        setFilter(values)
    }
    return (
        <div>
            <label className="drop">Select Options Here: </label>
            <MySelect
                options={selectOptions}
                selectedValue={selected}
                onChange={handleChange}
            />
        </div>
    )
}

export default DropdownFilter;
