import { useId } from "react";

export type Property<T> = {
    get: T;
    set: React.ChangeEventHandler<HTMLInputElement & HTMLTextAreaElement>
}

export type LabelledProperty<T> = { label: string } & Property<T>

export default function Field(prop: { label: string, before?: (id: string) => React.ReactNode, after?: (id: string) => React.ReactNode, cls?: string }) {
    const id = useId()
    return (
        <p className={prop.cls ?? id}>
            {prop.before && prop.before(id)}
            <label htmlFor={id}>{prop.label}</label>
            {prop.after && prop.after(id)}
        </p>
    )
}