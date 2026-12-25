import styles from "../CSS/Buttons.module.css"
import { useNavigate } from "react-router";

type ButtonProps = {
    onClick: () => void
    children: React.ReactNode
}

function BaseButton(props: { className: string, type?: 'submit' | 'reset' | 'button', btnProps: ButtonProps }) {
    const onClick = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        e.stopPropagation();
        props.btnProps.onClick()
    }

    return (
        <button type={props.type} className={props.className} onClick={onClick}>
            {props.btnProps.children}
        </button>
    )
}

export function CardButton(props: ButtonProps) {
    return (
        <BaseButton className={styles.card} btnProps={props} />
    )
}

export function CreateCardButton(props: ButtonProps) {
    return <BaseButton className={styles.createCard} btnProps={props} />
}

export function CloseButton(props: ButtonProps) {
    return <BaseButton className={styles.close} btnProps={props} />
}

export function SubmitButton(props: ButtonProps) {
    return <BaseButton type='submit' className={styles.submit} btnProps={props} />
}

export function DeleteButton(props: ButtonProps) {
    return <BaseButton className={styles.delete} btnProps={props} />
}

export function EditButton(props: { onClick: () => void }) {
    return <BaseButton className={styles.action} btnProps={{ ...props, children: <>✏️</> }} />
}

export function NavButton(props: { to: string, children: React.ReactNode }) {
    const navigate = useNavigate();
    return <BaseButton className="nav" btnProps={{ ...props, onClick: () => navigate(props.to) }} />
}

export function PopupButton(props: ButtonProps) {
    return <BaseButton type='submit' className={styles.popup} btnProps={props} />
}
