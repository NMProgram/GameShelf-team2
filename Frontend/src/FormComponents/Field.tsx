import { useId } from "react";
import styles from "../CSS/Field.module.css"

export default function Field(props: {label: string, children: (id: string) => React.ReactNode, atStart?: boolean})
{
    const id = useId();
    return (
        <div className={styles.field}>
            {props.atStart && props.children(id)}
            <label htmlFor={id}>{props.label}</label>
            {!props.atStart && props.children(id)}
        </div>
    )
}