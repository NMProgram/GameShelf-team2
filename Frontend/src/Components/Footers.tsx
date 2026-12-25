import ErrorMessage from "../FormComponents/ErrorMessage"
import styles from "../CSS/Footers.module.css"

export function FormFooter(props: { error: string | null, children: React.ReactNode }) {
    return (
        <>
            <footer className={styles.form}>
                {props.children}
            </footer>
            <ErrorMessage value={props.error} />
        </>
    )
}

export function CardFooter(props: {children: React.ReactNode}) {
    return (
        <footer className={styles.card}>
            {props.children}
        </footer>
    )
}
