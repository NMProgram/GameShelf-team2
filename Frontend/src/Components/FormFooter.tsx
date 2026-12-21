import styles from "../CSS/FormFooter.module.css"

export default function FormFooter(props: {children: React.ReactNode}) {
    return (
        <div className={styles.formFooter}>
            {props.children}
        </div>
    )
}
