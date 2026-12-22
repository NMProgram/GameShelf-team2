import ErrorMessage from "../FormComponents/ErrorMessage"
import styles from "../CSS/FormFooter.module.css"

export default function FormFooter(props: { error: string | null, children: React.ReactNode }) {
    return (
        <>
            <footer className={styles.form}>
                {props.children}
            </footer>
            <ErrorMessage value={props.error ?? null} />
        </>
    )
}
