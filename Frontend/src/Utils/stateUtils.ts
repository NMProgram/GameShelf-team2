import type { SetStateAction } from "react";

export function handleText(setter: React.Dispatch<SetStateAction<string | null>>) {
    return (e: React.ChangeEvent<HTMLInputElement>) => setter(e.target.value);
}

export function handleNumber(setter: React.Dispatch<SetStateAction<number>>) {
    return (e: React.ChangeEvent<HTMLInputElement>) => setter(Number(e.target.value))
}

export function handleFile(setter: React.Dispatch<SetStateAction<File | null>>) {
    return (e: React.ChangeEvent<HTMLInputElement>) => setter(e.target.files && e.target.files[0]);
}

export function handleCheckbox(get: string[], setter: React.Dispatch<SetStateAction<string[]>>)
{
    return function (e: React.ChangeEvent<HTMLInputElement>)
    {
        if (e.target.checked) {
            setter([...get, e.target.value])
        }
        else {
            setter(get.filter(value => value !== e.target.value))
        }
    }
}