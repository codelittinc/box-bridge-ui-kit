import { matchSorter } from "match-sorter";
import {
  ForwardedRef,
  RefObject,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";

/** What the Autocomplete ref exposes: focus moves to the input (react-hook-form focuses invalid fields this way). */
export type AutocompleteHandle = { focus: () => void };

type Props = {
  options: { label: string; value: number | string }[];
  value?: any;
  ref: ForwardedRef<AutocompleteHandle>;
};

type Response = {
  inputRef: RefObject<HTMLInputElement | null>;
  matches: { label: string; value: number | string }[];
  open: boolean;
  setOpen: (value: boolean) => void;
  searchValue: string;
  setSearchValue: (value: string) => void;
  selectedLabel: string | undefined;
};

const useAutoCompleteController = ({
  options,
  value,
  ref,
}: Props): Response => {
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
  }));

  const selectedLabel = useMemo(() => {
    const selected = options.find(
      (item) => String(item.value) === String(value)
    );
    return selected?.label;
  }, [value, options]);

  const matches = useMemo(() => {
    if (!searchValue) return options;
    const keys = ["label", "value"];
    const matched = matchSorter(options, searchValue, { keys });
    const selectedItem = options.find((item) => item.value === value);
    if (selectedItem && !matched.includes(selectedItem)) {
      matched.push(selectedItem);
    }
    return matched;
  }, [searchValue, value, options]);

  return {
    inputRef,
    matches,
    open,
    setOpen,
    searchValue,
    setSearchValue,
    selectedLabel,
  };
};

export default useAutoCompleteController;
