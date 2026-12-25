import styles from "../CSS/Headers.module.css"
import type { PopupProps } from "./Popup"
import { CloseButton } from "./Buttons"
import { Link } from "react-router"
import { TopNav } from "./Navbars"

function Header(props: { className: string, heading: React.ReactNode, aside: React.ReactNode }) {
    return (
        <header className={props.className}>
            {props.heading}
            {props.aside}
        </header>
    )
}

export function PopupHeader(props: PopupProps) {
    return (
        <Header className={styles.popup}
            heading={props.actionButtons}
            aside={<CloseButton onClick={props.onClose}>X</CloseButton>}
        />
    )
}

export function PageHeader(props: { header: string, sidebar: string }) {
    return (
        <Header className={styles.page}
            heading={<h2>{props.header}</h2>}
            aside={<p>{props.sidebar}</p>}
        />
    )
}

export function CardHeader(props: { title: string, children: React.ReactNode }) {
    return (
        <Header className={styles.card}
            heading={<h3>{props.title}</h3>}
            aside={<span>{props.children}</span>}
        />
    )
}

export function NavHeader() {
    return (
        <Header className={styles.nav}
            heading={<Link to="/" id={styles.logo}>GameShelf</Link>}
            aside={<TopNav />}
        />
    )
}
