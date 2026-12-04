import styles from "../CSS/GameHeader.module.css"

export default function GameHeader(props: {legend: string})
{
    return <legend className={styles.gameHeader}>{props.legend}</legend>
}