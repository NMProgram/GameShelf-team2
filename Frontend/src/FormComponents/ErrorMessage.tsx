import styles from "../CSS/ErrorMessage.module.css"

export default function ErrorMessage(props: { value: string | null; }) {
    return props.value && <p className={styles.error}>{props.value}</p>;
}
