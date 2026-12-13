import Field from "./Field";

export default function Multiselect(props: {legend: string, options: string[], children: (id: string, genre: string) => React.ReactNode}) {
    return (
        <fieldset className="multiselect">
            <legend>{props.legend}</legend>
            {props.options.map(opt => 
                <Field label={opt} key={opt}>
                    {(id) => props.children(id, opt)}
                </Field>
            )}
        </fieldset>
    );
}
