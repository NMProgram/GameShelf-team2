import styles from "../CSS/SubmitButton.module.css"

export default function SubmitButton() {
    return <button type='submit' className={styles.submit}>
        Submit
    </button>;
}
