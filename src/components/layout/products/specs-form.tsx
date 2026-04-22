import { PlusIcon, Trash2Icon } from "lucide-react";
import { type Control, useFieldArray } from "react-hook-form";
import { z } from "zod";
import { FormField } from "@/components/form/fields";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  FieldGroup,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui";
import {
  categories,
  laptopAttributes,
  phoneAttributes,
  tabletAttributes,
} from "@/data";
import type { CategoryKey } from "@/types/category.types";
import type { ProductFormInput } from "./product-form";

const specificationEntry = z.object({
  name: z
    .string()
    .trim()
    .max(100, "Specification name must be under 100 characters")
    .optional(),
  value: z
    .string()
    .trim()
    .max(100, "Specification must be under 100 characters")
    .optional(),
  derivedFrom: z.string().trim().optional(),
});

export type SpecificationEntryInput = z.infer<typeof specificationEntry>;

const specificationGroup = z.object({
  group: z
    .string()
    .trim()
    .max(100, "Specification group name must be under 100 characters")
    .optional(),
  spec: z.array(specificationEntry),
});

export type SpecificationGroupInput = z.infer<typeof specificationGroup>;

export const specificationSchema = z.object({
  specifications: z.array(specificationGroup),
});

export type SpecificationInputs = z.infer<typeof specificationSchema>;

function TableHeader({ columns }: { columns: [label: string, tip: string][] }) {
  return (
    <>
      {columns.map(([label, tip]) => (
        <Tooltip key={label}>
          <TooltipTrigger asChild>
            <span className="font-medium tracking-wide uppercase border-b border-dashed cursor-default text-[11px] text-muted-foreground w-fit border-muted-foreground/40">
              {label}
            </span>
          </TooltipTrigger>
          <TooltipContent side="top" className="text-xs max-w-48">
            {tip}
          </TooltipContent>
        </Tooltip>
      ))}
      <span />
    </>
  );
}

interface Props {
  control: Control<ProductFormInput>;
  categoryId: string;
}

const emptySpecEntry = (): SpecificationEntryInput => ({
  name: "",
  value: "",
  derivedFrom: "",
});

export const emptySpecGroup = (): SpecificationGroupInput => ({
  group: "",
  spec: [emptySpecEntry()],
});

const getCategoryKey = (id: string) => {
  const cat = categories.find((c) => c.id === id);
  return (cat?.name as CategoryKey) ?? "laptop";
};

export function SpecificationForm({ control, categoryId }: Props) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "specifications",
  });

  const category = getCategoryKey(categoryId);

  const attributes =
    category === "laptop"
      ? laptopAttributes
      : category === "phone"
        ? phoneAttributes
        : category === "tablet"
          ? tabletAttributes
          : laptopAttributes;

  const addSpecificationGroup = () => append(emptySpecGroup());
  const removeSpecificationGroup = (idx: number) => remove(idx);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Product Specifications</CardTitle>
        <CardDescription className="mt-1 text-sm text-muted-foreground">
          This step is optional — you can save the product without specs and add
          them later.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <FieldGroup>
          {fields.map((field, gIdx) => (
            <div key={field.id} className="p-4 space-y-3 rounded-md border">
              <div className="flex gap-4 items-end">
                <FormField
                  control={control}
                  name={`specifications.${gIdx}.group`}
                  type="text"
                  label={gIdx === 0 ? "Specification Group" : undefined}
                  placeholder="Display, Processor, Memory"
                />

                <Button
                  size="icon"
                  className="group-hover:text-rose-600 text-muted-foreground shrink-0 group"
                  variant="destructive"
                  disabled={fields.length === 1}
                  onClick={() => removeSpecificationGroup(gIdx)}
                >
                  <Trash2Icon className="text-rose-400" />
                </Button>
              </div>

              <div className="grid gap-2 px-1 grid-cols-[1fr_1fr_1fr_2rem]">
                <TableHeader
                  columns={[
                    ["Name", "Spec label shown to customers"],
                    ["Value", "Static value of the spec, e.g. '16GB', 'OLED'"],
                    [
                      "Derived From",
                      "Option attribute to read from, e.g. 'processorBrand'",
                    ],
                  ]}
                />
              </div>

              <SpecificationEntry
                control={control}
                attributes={attributes}
                gIdx={gIdx}
              />
            </div>
          ))}
        </FieldGroup>
      </CardContent>
      <CardFooter>
        <Button
          type="button"
          variant="outline"
          onClick={addSpecificationGroup}
          className="w-full h-10"
        >
          <PlusIcon className="mr-2 size-4" />
          Add Group
        </Button>
      </CardFooter>
    </Card>
  );
}

function SpecificationEntry({
  control,
  gIdx,
  attributes,
}: {
  gIdx: number;
  control: Control<ProductFormInput>;
  attributes: { label: string; value: string }[];
}) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: `specifications.${gIdx}.spec`,
  });

  const addSpec = () => append(emptySpecEntry());
  const removeSpec = (idx: number) => remove(idx);

  return (
    <section className="space-y-3">
      <div className="space-y-2">
        {fields.map((field, sIdx) => (
          <div
            key={field.id}
            className="grid gap-2 items-center grid-cols-[1fr_1fr_1fr_2rem]"
          >
            <FormField
              control={control}
              name={`specifications.${gIdx}.spec.${sIdx}.name`}
              type="text"
              placeholder="Screen Size, Display Type"
            />
            <FormField
              control={control}
              name={`specifications.${gIdx}.spec.${sIdx}.value`}
              type="text"
              placeholder="13.3, OLED"
            />
            <FormField
              control={control}
              name={`specifications.${gIdx}.spec.${sIdx}.derivedFrom`}
              type="select"
              options={attributes}
              placeholder="Select attribute"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-destructive"
              onClick={() => removeSpec(sIdx)}
              disabled={fields.length === 1}
            >
              <Trash2Icon className="size-4" />
            </Button>
          </div>
        ))}
      </div>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => addSpec()}
      >
        <PlusIcon className="mr-1 size-3.5" />
        Add Spec
      </Button>
    </section>
  );
}
