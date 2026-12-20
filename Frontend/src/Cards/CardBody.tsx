import styles from "../CSS/CardBody.module.css"

export default function CardBody(props: { children: React.ReactNode }) {
    return (
        <div className={styles.cardBody}>
            {props.children}
        </div>
    )
}
