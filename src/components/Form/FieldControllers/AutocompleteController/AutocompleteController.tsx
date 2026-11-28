import { ReactNode } from "react";
import {
  Control,
  FieldValues,
  Path,
  useController,
  UseControllerProps,
} from "react-hook-form";
import Autocomplete, {
  AutocompleteProps,
} from "../../../Autocomplete/Autocomplete";

export type AutocompleteControllerProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  /** The visible label. `fieldTitle` is accepted too, as in SelectController. */
  label?: string;
  fieldTitle?: string;
  options: { label: string; value: number | string }[];
  required?: boolean;
  rules?: UseControllerProps<T>["rules"];
  helperText?: ReactNode;
  withObjectValue?: boolean;
} & Omit<
  AutocompleteProps,
  "onChange" | "value" | "options" | "label" | "name" | "helperText"
>;

const AutocompleteController = <T extends FieldValues>({
  name,
  control,
  required,
  rules,
  options = [],
  withObjectValue = true,
  label,
  fieldTitle,
  helperText,
  error: suppliedError,
  onBlur,
  ...rest
}: AutocompleteControllerProps<T>) => {
  const {
    field,
    fieldState: { error },
  } = useController({
    name,
    control,
    rules: { required: required && "This field is required", ...rules },
  });

  return (
    <Autocomplete
      {...rest}
      ref={field.ref}
      name={field.name}
      label={label ?? fieldTitle}
      options={options}
      required={required}
      error={!!error || suppliedError}
      helperText={error?.message ?? helperText}
      onChange={(newValue: any) => {
        const isValueObject = typeof newValue === "object";
        let v = newValue;
        if (!withObjectValue && isValueObject) {
          v = newValue.id;
        }
        field.onChange(v);
      }}
      onBlur={(event) => {
        field.onBlur();
        onBlur?.(event);
      }}
      value={field.value || null}
    />
  );
};

export default AutocompleteController;
