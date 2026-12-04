import Field from "./Field";
import FieldSet from "./FieldSet";

import styles from "../CSS/MultiSelect.module.css";

export default function Multiselect(props: {legend: string, options: string[], children: (id: string, genre: string) => React.ReactNode}) {
    return (
        <FieldSet legend={props.legend} style={styles.multiselect}>
            {props.options.map(opt => 
                <Field label={opt} key={opt}>
                    {(id) => props.children(id, opt)}
                </Field>
            )}
        </FieldSet>
    );
}
