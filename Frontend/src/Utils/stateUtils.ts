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
