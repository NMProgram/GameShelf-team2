import styles from "../CSS/CardButtons.module.css"

type ButtonProps = {
    text: string, 
    onClick: () => void
}

function BaseCardButton(props: {style: string, buttonProps: ButtonProps}) {
    return (
        <button className={props.style} onClick={e => { e.stopPropagation(); props.buttonProps.onClick() }}>
            {props.buttonProps.text}
        </button>
    )
}

export function CardButton(props: ButtonProps) {
    return <BaseCardButton style={styles.cardButton} buttonProps={props} />
}

export function CreateCardButton(props: ButtonProps) {
    return <BaseCardButton style={styles.createCardButton} buttonProps={props} />
}
