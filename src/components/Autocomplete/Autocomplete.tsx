import {
  FocusEventHandler,
  forwardRef,
  ForwardRefRenderFunction,
  ReactNode,
  useEffect,
  useId,
  useRef,
} from "react";
import {
  Combobox,
  ComboboxItem,
  ComboboxList,
  ComboboxProvider,
} from "@ariakit/react";
import FormHelperText from "@mui/material/FormHelperText";
import classNames from "classnames";
import { ChevronUpDownIcon } from "./icons/ChevronUpDownIcon";
import { CheckIcon } from "./icons/CheckIcon";
import useAutoCompleteController, {
  AutocompleteHandle,
} from "./useAutoCompleteController";
import styles from "./styles.module.css";

export type { AutocompleteHandle };

export interface AutocompleteProps {
  label?: string;
  multiple?: boolean;
  onChange: (value: any) => void;
  options: { label: string; value: number | string }[];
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

const AutocompleteComponent: ForwardRefRenderFunction<
  AutocompleteHandle,
  AutocompleteProps
> = (
  {
    value,
    onChange,
    options,
    placeholder,
    label,
    id: suppliedId,
    required,
    disabled,
    error,
    helperText,
    onBlur,
    "aria-describedby": describedBy,
    "data-testid": testId,
  },
  ref
) => {
  const generatedId = useId();
  const id = suppliedId ?? generatedId;
  const helperTextId = `${id}-helper-text`;
  const {
    inputRef,
    matches,
    open,
    setOpen,
    searchValue,
    setSearchValue,
    selectedLabel,
  } = useAutoCompleteController({ options, value, ref });

  // The list is rendered here, not in a popover, so it closes on a press
  // outside the field and on Escape (choosing an option closes it too).
  const wrapperRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const closeOnOutsidePress = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, [open, setOpen]);

  return (
    <div ref={wrapperRef} className={styles["wrapper"]}>
      {label && (
        <label id={`${id}-label`} htmlFor={id} className={styles["label"]}>
          {label}
        </label>
      )}
      <ComboboxProvider
        open={open}
        setOpen={setOpen}
        resetValueOnHide
        value={searchValue}
        setValue={setSearchValue}
      >
        <div className={styles["input-wrapper"]}>
          {/* The input holds the search text, not the chosen value: it gets no
              name (a native submit would send the search text) and no native
              required (the browser would refuse a form whose value is chosen
              but whose search text is empty). react-hook-form holds the value. */}
          <Combobox
            ref={inputRef}
            id={id}
            placeholder={selectedLabel || placeholder || "Select..."}
            className={classNames(styles["combobox"], {
              [styles["combobox-error"]]: error,
            })}
            autoSelect
            disabled={disabled}
            aria-required={required || undefined}
            aria-invalid={error ? true : undefined}
            aria-describedby={
              [describedBy, helperText ? helperTextId : undefined]
                .filter(Boolean)
                .join(" ") || undefined
            }
            data-testid={testId}
            onBlur={onBlur}
            onKeyDown={(event) => {
              // With the list open, Escape closes only the list, not a
              // dialog the field sits in.
              if (event.key === "Escape" && open) {
                event.preventDefault();
                event.stopPropagation();
                setOpen(false);
              }
            }}
          />
          <button
            type="button"
            className={styles["toggle-button"]}
            onClick={() => setOpen(!open)}
            tabIndex={-1}
            aria-hidden="true"
            disabled={disabled}
          >
            <ChevronUpDownIcon />
          </button>
        </div>
        {open && matches.length > 0 && (
          <ComboboxList
            className={styles["listbox"]}
            aria-labelledby={label ? `${id}-label` : undefined}
          >
            {matches.map(({ label: optLabel, value: optValue }: any) => (
              <ComboboxItem
                key={optValue}
                className={styles["item"]}
                onClick={() => {
                  onChange(optValue);
                  setOpen(false);
                }}
              >
                <span className={styles["item-text"]}>{optLabel}</span>
                {String(optValue) === String(value) && (
                  <span className={styles["item-indicator"]}>
                    <CheckIcon />
                  </span>
                )}
              </ComboboxItem>
            ))}
          </ComboboxList>
        )}
      </ComboboxProvider>
      {helperText && (
        <FormHelperText id={helperTextId} error={error} sx={{ mt: 0 }}>
          {helperText}
        </FormHelperText>
      )}
    </div>
  );
};

const Autocomplete = forwardRef<AutocompleteHandle, AutocompleteProps>(
  AutocompleteComponent
);

Autocomplete.displayName = "Autocomplete";

export default Autocomplete;
