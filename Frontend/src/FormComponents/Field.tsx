import { useId, type SetStateAction } from "react";
import styles from "../CSS/Field.module.css"
import { handleChange } from "../Utilities/ReactUtils";

export type InputProps = {
    type: string;
    get: () => string | number | null;
}

export type HTMLValidationProps = {
    required?: boolean;
    minLength?: number;
    maxLength?: number;
    min?: number;
    max?: number;
    pattern?: string;
}

function nameof<T>(get: () => T) {
    const fn = get.toString();
    return fn.slice(fn.lastIndexOf('.') + 1, fn.length);
}

export default function Field(props: { label: React.ReactNode | string, children: (id: string) => React.ReactNode }) {
    const id: string = useId();
    return (
        <div className={styles.field}>
            <label htmlFor={id}>{props.label}</label>
            {props.children(id)}
        </div>
    )
}

export function InputField<TState>(props: { setter: (state: SetStateAction<TState>) => void, input: InputProps, validation?: HTMLValidationProps, children: React.ReactNode }) {
    return (
        <Field label={props.children}>
            {(id: string) => (
                <input
                    id={id}
                    type={props.input.type}
                    name={nameof(props.input.get)}
                    value={props.input.get() ?? ""}
                    onChange={handleChange(props.setter)}
                    required={props.validation?.required}
                    min={props.validation?.min}
                    max={props.validation?.max}
                    minLength={props.validation?.minLength}
                    maxLength={props.validation?.maxLength}
                    pattern={props.validation?.pattern}
                />
            )}
        </Field>
    )
}

type State<T> = (state: SetStateAction<T>) => void;

export function SelectField<TState>(props: { label: string, get: () => string | number | null, set: State<TState>, required?: boolean, children: React.ReactNode }) {
    return (
        <Field label={props.label}>
            {(id: string) => (
                <select
                    id={id}
                    name={nameof(props.get)}
                    value={props.get() ?? ""}
                    onChange={handleChange(props.set)}
                    required={props.required}
                >{props.children}</select>
            )}
        </Field>
    )
}
