import { UploadIcon, XIcon } from "lucide-react";
import type { HTMLInputTypeAttribute } from "react";
import {
  type Control,
  Controller,
  type ControllerFieldState,
  type ControllerRenderProps,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { toast } from "sonner";
import {
  Button,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "@/components/ui";
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemDelete,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadList,
  FileUploadTrigger,
} from "@/components/ui/file-upload";
import { cn } from "@/lib/utils";

interface Props<TField extends FieldValues> {
  control: Control<TField>;
  name: Path<TField>;
  placeholder?: string;
  label?: string;
  type?: HTMLInputTypeAttribute;
  min?: number;
  max?: number;
  description?: string;
  className?: string;
  accept?: string;
  options?: { label: string; value: string }[];
}

interface RenderInputProps<TField extends FieldValues> {
  field: ControllerRenderProps<TField, Path<TField>>;
  fieldState: ControllerFieldState;
  type: HTMLInputTypeAttribute;
  placeholder?: string;
  max?: number;
  min?: number;
  className?: string;
  accept?: string;
  options?: { label: string; value: string }[];
}

const RenderInput = <TField extends FieldValues>({
  type,
  field,
  fieldState,
  placeholder,
  className,
  ...rest
}: RenderInputProps<TField>) => {
  switch (type) {
    case "textarea": {
      return (
        <Textarea
          {...field}
          id={field.name}
          aria-invalid={fieldState.invalid}
          placeholder={placeholder}
          className={className}
        />
      );
    }

    case "select": {
      return (
        <Select
          name={field.name}
          value={field.value}
          onValueChange={field.onChange}
        >
          <SelectTrigger
            id={field.name}
            aria-invalid={fieldState.invalid}
            className={cn("w-full", className)}
          >
            <SelectValue placeholder={placeholder ?? "Select"} />
          </SelectTrigger>
          <SelectContent position="item-aligned">
            {rest.options?.map(({ label, value }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    }

    case "image": {
      const MAX = rest.max ?? 10;

      return (
        <FileUpload
          maxFiles={MAX}
          name={field.name}
          maxSize={1024 * 1024 * 5}
          className={cn("w-full", className)}
          value={field.value}
          onValueChange={field.onChange}
          onFileReject={(_, message) => {
            toast.error(message);
          }}
          multiple
        >
          <FileUploadDropzone>
            <div className="flex flex-col gap-1 items-center text-center">
              <div className="flex justify-center items-center p-2.5 rounded-full border">
                <UploadIcon className="size-6 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium">Drag & drop files here</p>
              <p className="text-xs text-muted-foreground">
                Or click to browse (max 2 files, up to 5MB each)
              </p>
            </div>
            <FileUploadTrigger asChild>
              <Button variant="outline" size="sm" className="mt-2 w-fit">
                Browse files
              </Button>
            </FileUploadTrigger>
          </FileUploadDropzone>
          <FileUploadList>
            {Array.isArray(field.value) &&
              field?.value?.map((file: File) => (
                <FileUploadItem key={`idx-${`${file.name}`}`} value={file}>
                  <FileUploadItemPreview />
                  <FileUploadItemMetadata />
                  <FileUploadItemDelete asChild>
                    <Button variant="ghost" size="icon" className="size-7">
                      <XIcon />
                    </Button>
                  </FileUploadItemDelete>
                </FileUploadItem>
              ))}
          </FileUploadList>
        </FileUpload>
      );
    }

    case "number": {
      return (
        <Input
          {...field}
          type="number"
          id={field.name}
          aria-invalid={fieldState.invalid}
          placeholder={placeholder}
          min={rest.min}
          max={rest.max}
          className={className}
        />
      );
    }

    default: {
      return (
        <Input
          {...field}
          id={field.name}
          aria-invalid={fieldState.invalid}
          placeholder={placeholder}
          type={type}
          accept={rest.accept}
          className={className}
        />
      );
    }
  }
};

export function FormField<TField extends FieldValues>(props: Props<TField>) {
  const { control, type = "text", name, label } = props;
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          {label && <FieldLabel id={field.name}>{label}</FieldLabel>}

          <RenderInput
            {...props}
            type={type}
            field={field}
            fieldState={fieldState}
          />

          {props.description && (
            <FieldDescription>{props.description}</FieldDescription>
          )}

          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
}
