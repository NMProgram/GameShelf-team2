type State<T> = (state: React.SetStateAction<T>) => void

export function handleChange<T>(set: State<T>, transform?: (input: string) => object) {
    return (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = event.target;
        set(prev => ({
            ...prev,
            [name]: transform ? transform(value) : value
        }))
    }
}
