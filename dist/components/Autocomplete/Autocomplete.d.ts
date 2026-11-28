import { FocusEventHandler, ReactNode } from 'react';
import { AutocompleteHandle } from './useAutoCompleteController';
export type { AutocompleteHandle };
export interface AutocompleteProps {
    label?: string;
    multiple?: boolean;
    onChange: (value: any) => void;
    options: {
        label: string;
        value: number | string;
    }[];
    placeholder?: string;
    value?: any;
    /** The input's id; the label points at it. Generated when omitted. */
    id?: string;
    /** Marks the field required for assistive technology (aria-required). */
    required?: boolean;
    disabled?: boolean;
    /** Marks the input invalid (aria-invalid) and shows the helper text as an error. */
    error?: boolean;
    /** Text under the field, read as the input's description. */
    helperText?: ReactNode;
    onBlur?: FocusEventHandler<HTMLInputElement>;
    "aria-describedby"?: string;
    "data-testid"?: string;
}
declare const Autocomplete: import('react').ForwardRefExoticComponent<AutocompleteProps & import('react').RefAttributes<AutocompleteHandle>>;
export default Autocomplete;
