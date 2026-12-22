import type React from "react"
import styles from "../CSS/CardFooter.module.css"

export default function CardFooter(props: {children: React.ReactNode}) {
    return (
        <footer className={styles.card}>
            {props.children}
        </footer>
    )
}
