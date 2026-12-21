import styles from "../CSS/SignupList.module.css"
import type { Signup } from "../Types/GameSession"
import SignupItem from "./SignupItem"

export default function SignupList({ signups }: { signups: Signup[] }) {
    if (signups.length === 0) {
        return <p>No signups yet</p>
    }

    return (
        <ol className={styles.signup}>
            {signups.map(signup => <SignupItem key={signup.member.id} signup={signup} />)}
        </ol>
    )
}
