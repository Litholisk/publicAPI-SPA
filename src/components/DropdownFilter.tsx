interface DropdownFilterProps<T> {
    options: Promise<T[]>;
    setFilter: (filter: T[]) => void;
}

function DropdownFilter<T>({options, setFilter}: DropdownFilterProps<T>) {
    
    
    return (
        <>
        </>
    )
}

export default DropdownFilter;
