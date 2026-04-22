"use client";

import { Plus, Trash2, XIcon } from "lucide-react";
import { type Control, useFieldArray } from "react-hook-form";
import z from "zod";
import { FormField } from "@/components/form/fields";
import {
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  FieldGroup,
} from "@/components/ui";
import {
  categories,
  laptopAttributes,
  phoneAttributes,
  tabletAttributes,
} from "@/data";
import type { CategoryKey } from "@/types/category.types";
import type { ProductFormInput } from "./product-form";

const attributeSchema = z.object({
  key: z.string().min(1, "Select attribute"),
  value: z.string().min(1, "Enter value"),
});

export const variantSchema = z.object({
  sku: z
    .string()
    .min(8, "Stock keeping unit requires at least 8 characters")
    .max(12, "Stock keeping unit must be under 12 characters"),
  price: z.string().min(1, "Price is required"),
  salePrice: z.string().optional(),
  quantity: z.string().min(1, "Quantity required"),
  attributes: z.array(attributeSchema).min(1),
});

export type ProductVariant = z.infer<typeof variantSchema>;

export const variantsSchema = z.object({
  variants: z.array(variantSchema).min(1, "At least one variant is required"),
});

export type VariantsType = z.infer<typeof variantsSchema>;

interface Props {
  categoryId: string;
  control: Control<ProductFormInput>;
}

const sku = () => Math.random().toString(12).slice(2, 10).toUpperCase();

export const emptyVariant = (): ProductVariant => ({
  sku: sku(),
  price: "",
  salePrice: "",
  quantity: "",
  attributes: [{ key: "", value: "" }],
});

// const buildAttributes = (attrs: { label: string; value: string }[]) =>
//   attrs.map((a) => ({
//     key: a.value,
//     value: "",
//   }));

const getCategoryKey = (id: string) => {
  const cat = categories.find((c) => c.id === id);
  return (cat?.name as CategoryKey) ?? "laptop";
};

export function VariantForm({ categoryId, control }: Props) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "variants",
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

  const addVariant = () => append(emptyVariant());
  const removeVariant = (idx: number) => remove(idx);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Product Variants</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {fields.map((field, vIdx) => (
          <section key={field.id} className="p-4 space-y-3 rounded-md border">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-muted-foreground">
                Variant {vIdx + 1}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-7 text-muted-foreground hover:text-destructive"
                onClick={() => removeVariant(vIdx)}
                disabled={fields.length === 1}
              >
                <Trash2 className="size-3.5" />
              </Button>
            </div>

            <FieldGroup className="space-y-3">
              <FormField
                control={control}
                name={`variants.${vIdx}.sku`}
                label="Stock Keeping Unit (SKU)"
                placeholder="68085257"
                type="text"
              />

              <div className="grid grid-cols-3 gap-3">
                <FormField
                  control={control}
                  name={`variants.${vIdx}.price`}
                  label="Price"
                  type="number"
                  min={1}
                  max={1000000000}
                />

                <FormField
                  control={control}
                  name={`variants.${vIdx}.salePrice`}
                  label="Sale Price"
                  type="number"
                  min={1}
                  max={1000000000}
                />

                <FormField
                  control={control}
                  name={`variants.${vIdx}.quantity`}
                  label="Quantity"
                  type="number"
                  min={1}
                  max={10000}
                />
              </div>

              <AttributesFieldArray
                control={control}
                attributes={attributes}
                vIdx={vIdx}
              />
            </FieldGroup>
          </section>
        ))}
      </CardContent>
      <CardFooter>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={addVariant}
        >
          <Plus className="mr-2 size-4" />
          Add Variant
        </Button>
      </CardFooter>
    </Card>
  );
}

function AttributesFieldArray({
  control,
  vIdx,
  attributes,
}: {
  control: Control<ProductFormInput>;
  vIdx: number;
  attributes: { label: string; value: string }[];
}) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: `variants.${vIdx}.attributes`,
  });
  return (
    <div className="space-y-2">
      {fields.map((field, idx) => (
        <section key={field.id} className="flex gap-2">
          <FormField
            control={control}
            name={`variants.${vIdx}.attributes.${idx}.key`}
            type="select"
            options={attributes}
          />

          <FormField
            type="text"
            control={control}
            name={`variants.${vIdx}.attributes.${idx}.value`}
            placeholder="16G, Intel Core i713750H"
          />

          <Button variant="destructive" size="icon" onClick={() => remove(idx)}>
            <XIcon className="size-3.4 shrink-0" />
          </Button>
        </section>
      ))}

      <Button variant="outline" onClick={() => append({ key: "", value: "" })}>
        <Plus className="mr-1 size-3.5" />
        Add Attribute
      </Button>
    </div>
  );
}
