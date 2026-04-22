import type { ChangeEvent, ReactNode } from "react";
import { Field, FieldDescription, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";

type SelectFieldProps = {
  label?: string;
  value?: string;
  name?: string;
  placeholder?: string;
  onValueChange?: (val: string) => void;
  children: ReactNode;
};

export function SelectField({
  label,
  value,
  onValueChange,
  name,
  placeholder,
  children,
}: SelectFieldProps) {
  return (
    <Field>
      {label && <FieldLabel htmlFor={name}>{label}</FieldLabel>}
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger id={name}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>{children}</SelectContent>
      </Select>
    </Field>
  );
}

type FormFieldProps = {
  label?: string;
  type?: string;
  name?: string;
  placeholder?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  value?: string | number;
  required?: boolean;
  description?: string;
  min?: number;
  max?: number;
};

export function FormField({
  label,
  name,
  type = "text",
  placeholder,
  value,
  required,
  onChange,
  description,
  min,
  max,
}: FormFieldProps) {
  const input = () => {
    switch (type) {
      case "textarea": {
        return (
          <Textarea
            className="min-h-40"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
          />
        );
      }

      case "number": {
        return (
          <Input
            id={name}
            placeholder={placeholder}
            type="number"
            min={min}
            max={max}
            onChange={onChange}
            value={value}
            required={required}
          />
        );
      }

      default: {
        return (
          <Input
            id={name}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            required={required}
          />
        );
      }
    }
  };

  return (
    <Field>
      {label && <FieldLabel htmlFor={name}>{label}</FieldLabel>}
      {input()}
      {description && <FieldDescription>{description}</FieldDescription>}
    </Field>
  );
}
