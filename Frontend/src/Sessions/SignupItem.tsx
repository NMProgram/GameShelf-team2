import styles from "../CSS/SignupItem.module.css"
import type { Signup } from "../Types/GameSession"

export default function SignupItem(props: {signup: Signup}) {
    return (
        <li className={styles.signup}>
            <span>{props.signup.member.name}</span>
            {props.signup.broughtGame && (
                <span id={styles.broughtGame}> ({props.signup.broughtGame.name})</span>
            )}
        </li>
    )
}
