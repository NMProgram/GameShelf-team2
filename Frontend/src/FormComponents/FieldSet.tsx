export default function FieldSet(props: { legend: string; style?: string; children: React.ReactNode; }) {
    return (
        <fieldset>
            <legend className={props.style}>{props.legend}</legend>
            {props.children}
        </fieldset>
    );
}
