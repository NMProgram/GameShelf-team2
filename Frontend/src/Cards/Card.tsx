import type React from "react"
import styles from "../CSS/Cards.module.css"
import { CardFooter } from "../Components/Footers"
import CardBody from "./CardBody"

export default function Card(props: {
    onOpen: () => void;
    title: string;
    aside?: React.ReactNode | string;
    footer: string;
    children?: React.ReactNode
}) {
    return (
        <li className={styles.card} onClick={props.onOpen} role="button" onKeyDown={e => e.key === "Enter" && props.onOpen()}>
            <header>
                <h3>{props.title}</h3>
                <span>{props.aside}</span>
            </header>
            <CardBody>{props.children}</CardBody>
            <CardFooter>{props.footer}</CardFooter>
        </li>
    )
}
