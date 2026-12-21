import type React from "react"
import styles from "../CSS/CardFooter.module.css"

export default function CardFooter(props: {children: React.ReactNode}) {
    return (
        <p className={styles.cardFooter}>
            {props.children}
        </p>
    )
}
