import styles from "../CSS/SessionAside.module.css"

function formatDateTime(iso: string) {
    return new Date(iso).toLocaleString('en-GB', {
        weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit'
    })
}

export default function SessionAside(props: {place: string, time: string}) {
    return (
        <aside className={styles.session}>
            <p>{props.place}</p>
            <p>{formatDateTime(props.time)}</p>
        </aside>
    )
}
