export default function Option(props: { value: string | number; }) {
    return <option key={props.value} value={props.value}>{props.value}</option>;
}
