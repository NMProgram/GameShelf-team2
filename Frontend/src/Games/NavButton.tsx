import { useNavigate } from "react-router"
import styles from "../CSS/NavButton.module.css"

export default function NavButton(props: { to: string, children: React.ReactNode }) {
    const navigate = useNavigate();
    return (
        <button onClick={() => navigate(props.to)} className={styles.nav}>
            {props.children}
        </button>
    )
}
