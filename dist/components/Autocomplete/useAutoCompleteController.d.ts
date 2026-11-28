import { ForwardedRef, RefObject } from 'react';
/** What the Autocomplete ref exposes: focus moves to the input (react-hook-form focuses invalid fields this way). */
export type AutocompleteHandle = {
    focus: () => void;
};
type Props = {
    options: {
        label: string;
        value: number | string;
    }[];
    value?: any;
    ref: ForwardedRef<AutocompleteHandle>;
};
type Response = {
    inputRef: RefObject<HTMLInputElement | null>;
    matches: {
        label: string;
        value: number | string;
    }[];
    open: boolean;
    setOpen: (value: boolean) => void;
    searchValue: string;
    setSearchValue: (value: string) => void;
    selectedLabel: string | undefined;
};
declare const useAutoCompleteController: ({ options, value, ref, }: Props) => Response;
export default useAutoCompleteController;
