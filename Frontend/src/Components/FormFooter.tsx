import ErrorMessage from "../FormComponents/ErrorMessage"
import styles from "../CSS/FormFooter.module.css"

export default function FormFooter(props: { error: string | null, children: React.ReactNode }) {
    return (
        <>
            <div className={styles.formFooter}>
                {props.children}
            </div>
            <ErrorMessage value={props.error ?? null} />
        </>
    )
}
