
type BuscadorProps = {
    value: string,
    onChange: (value: string) => void,
    placeholder: string
}

export default function Buscador({ value, onChange, placeholder }: BuscadorProps) {
    return (
        <input
            type='text'
            value={value}
            onChange={e => onChange(e.target.value)}
            placeholder={placeholder}
            style={{ marginBottom: "1rem" }}
        />
    )
}
