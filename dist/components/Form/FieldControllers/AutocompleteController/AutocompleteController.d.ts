import { ReactNode } from 'react';
import { Control, FieldValues, Path, UseControllerProps } from 'react-hook-form';
import { AutocompleteProps } from '../../../Autocomplete/Autocomplete';
export type AutocompleteControllerProps<T extends FieldValues> = {
    control: Control<T>;
    name: Path<T>;
    /** The visible label. `fieldTitle` is accepted too, as in SelectController. */
    label?: string;
    fieldTitle?: string;
    options: {
        label: string;
        value: number | string;
    }[];
    required?: boolean;
    rules?: UseControllerProps<T>["rules"];
    helperText?: ReactNode;
    withObjectValue?: boolean;
} & Omit<AutocompleteProps, "onChange" | "value" | "options" | "label" | "name" | "helperText">;
declare const AutocompleteController: <T extends FieldValues>({ name, control, required, rules, options, withObjectValue, label, fieldTitle, helperText, error: suppliedError, onBlur, ...rest }: AutocompleteControllerProps<T>) => import('react').JSX.Element;
export default AutocompleteController;
