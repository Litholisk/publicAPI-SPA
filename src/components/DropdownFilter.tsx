import React, { useState } from 'react'
import DynamicSelect from 'react-dynamic-select'

// Your wrapper (as in your snippet)
interface Option {
    value: string
    label: string
}

interface MySelectProps {
    options: Option[]
    selectedValue: Option | string | null
    onChange: (value: any) => void
}

const MySelect = ({ options, selectedValue, onChange }: MySelectProps) => (
    <DynamicSelect options={options} value={selectedValue} onChange={onChange} />
)


interface DropdownFilterProps {
    options: string[]
    setFilter: (value: string) => void
}

function DropdownFilter({options, setFilter}: DropdownFilterProps) {
    const [selected, setSelected] = useState<Option | string | null>(null)

    const selectOptions: Option[] = options.map((o) => ({ value: o, label: o }))

    const handleChange = (val: any) => {
        setSelected(val)
        setFilter(typeof val === 'object' && val !== null ? val.value : val)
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
