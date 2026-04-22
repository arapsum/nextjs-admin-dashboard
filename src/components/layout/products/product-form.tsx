"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { type Control, type SubmitHandler, useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";
import { FormField } from "@/components/form/fields";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  FieldGroup,
} from "@/components/ui";
import { brands, categories, years } from "@/data";
import { cn } from "@/lib/utils";
import {
  emptySpecGroup,
  SpecificationForm,
  specificationSchema,
} from "./specs-form";
import { emptyVariant, VariantForm, variantsSchema } from "./variant-form";

const baseSchema = z.object({
  categoryId: z.string().min(1, "Category is required"),
  brandId: z.string().min(1, "Brand is required"),
  model: z.string().min(3, "Model requires 3 characters"),
  year: z.enum(["2026", "2025", "2024", "2023", "2022", "2021", "2020"]),
  modelNumber: z.string().optional(),
  modelName: z.string().optional(),
  description: z.string().optional(),
  images: z
    .array(z.instanceof(File))
    .min(2, "Product needs at least two images"),
});

type BaseInputs = z.infer<typeof baseSchema>;

const STEPS = [
  { label: "Product Details", description: "Basic info & images" },
  { label: "Variants", description: "SKU, pricing & stock" },
  { label: "Specifications", description: "Technical specs (optional)" },
];

function StepIndicator({ current }: { current: number }) {
  return (
    <nav aria-label="Form steps" className="mb-8">
      <ol className="flex gap-0 items-start">
        {STEPS.map((step, idx) => {
          const state =
            idx < current ? "done" : idx === current ? "active" : "upcoming";

          return (
            <li key={step.label} className="flex flex-1 items-start">
              {/* Step circle + label */}
              <div className="flex flex-col gap-1.5 items-center shrink-0">
                <span
                  className={[
                    "flex size-8 items-center justify-center rounded-full border-2 text-xs font-semibold transition-colors duration-300",
                    state === "done"
                      ? "border-primary bg-primary text-primary-foreground"
                      : state === "active"
                        ? "border-primary bg-background text-primary"
                        : "border-muted bg-background text-muted-foreground",
                  ].join(" ")}
                >
                  {state === "done" ? (
                    <CheckIcon className="size-4" />
                  ) : (
                    idx + 1
                  )}
                </span>
                <div className="text-center">
                  <p
                    className={[
                      "text-xs font-medium leading-tight",
                      state === "upcoming"
                        ? "text-muted-foreground"
                        : "text-foreground",
                    ].join(" ")}
                  >
                    {step.label}
                  </p>
                  <p className="hidden sm:block text-[10px] text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Connector line (skip after last step) */}
              {idx < STEPS.length - 1 && (
                <div
                  className={[
                    "mt-4 mx-2 flex-1 h-0.5 transition-colors duration-500",
                    idx < current ? "bg-primary" : "bg-border",
                  ].join(" ")}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function BaseForm({ control }: { control: Control<FormInputs> }) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Product Details</CardTitle>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <section className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <FormField
                control={control}
                name="categoryId"
                type="select"
                placeholder="Select category"
                label="Category"
                options={categories.map((cat) => ({
                  label: cat.name,
                  value: cat.id,
                }))}
              />
              <FormField
                control={control}
                name="brandId"
                type="select"
                placeholder="Select brand"
                label="Brand"
                options={brands.map((brand) => ({
                  label: brand.name,
                  value: brand.id,
                }))}
              />
              <FormField
                control={control}
                name="year"
                type="select"
                placeholder="Select year"
                label="Year"
                options={years.map((year) => ({
                  label: year.toString(),
                  value: year.toString(),
                }))}
              />
            </section>

            <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FormField
                control={control}
                label="Model"
                name="model"
                placeholder="XPS 13"
                type="text"
              />
              <FormField
                control={control}
                name="modelNumber"
                label="Model Number"
                type="text"
                placeholder="XPS9345-SX12784BLK-PUS"
              />
            </section>

            <FormField
              control={control}
              type="text"
              name="modelName"
              label="Model Name"
              placeholder="XPS 13 9345 PLUS"
            />

            <FormField
              control={control}
              name="description"
              label="Description"
              type="textarea"
              description="Provide a detailed description for better visibility"
              className="min-h-40"
            />
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Product Gallery</CardTitle>
        </CardHeader>
        <CardContent>
          <FieldGroup className="">
            <FormField control={control} name="images" type="image" max={10} />
          </FieldGroup>
        </CardContent>
      </Card>
    </div>
  );
}

const formSchema = z.object({
  ...baseSchema.shape,
  ...variantsSchema.shape,
  ...specificationSchema.shape,
});

type FormInputs = z.infer<typeof formSchema>;

export function ProductForm() {
  const [step, setStep] = useState(0);

  const form = useForm<FormInputs>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      categoryId: "",
      brandId: "",
      year: "2026",
      model: "",
      modelName: "",
      modelNumber: "",
      description: "",
      images: [],
      variants: [emptyVariant()],
      specifications: [emptySpecGroup()],
    },
  });

  const stepFields = [
    [
      "categoryId",
      "brandId",
      "model",
      "year",
      "modelNumber",
      "modelName",
      "images",
      "description",
    ],
    ["variants"],
    ["specifications"],
  ];

  const canGoNext = step < STEPS.length - 1;
  const canGoBack = step > 0;

  const handleNext = async () => {
    const isValid = await form.trigger(stepFields[step]);

    if (!isValid) return; // ❌ stop navigation
    if (canGoNext) setStep((s) => s + 1);
  };

  const handleBack = () => {
    if (canGoBack) setStep((s) => s - 1);
  };

  const onSubmit: SubmitHandler<FormInputs> = async (data) => {
    const parsedInputs = {
      ...data,
      specifications: Object.fromEntries(
        data.specifications.map((g) => [
          g.group,
          Object.fromEntries(
            g.spec.map((s) => [
              s.name,
              s.derivedFrom
                ? { value: s.value, derivedFrom: s.derivedFrom }
                : { value: s.value },
            ]),
          ),
        ]),
      ),
    };

    toast.success(JSON.stringify(parsedInputs), {
      id: "created-product",
    });
  };

  return (
    <section>
      <StepIndicator current={step} />

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className={cn(step === 0 ? "block" : "hidden")}>
          <BaseForm control={form.control} />
        </div>

        <div className={cn(step === 1 ? "block" : "hidden")}>
          <VariantForm
            categoryId={form.watch("categoryId")}
            control={form.control}
          />
        </div>

        <div className={cn(step === 2 ? "block" : "hidden")}>
          <SpecificationForm
            control={form.control}
            categoryId={form.watch("categoryId")}
          />
        </div>

        <div className="flex justify-between items-center pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={handleBack}
            disabled={!canGoBack}
            className="flex gap-1 justify-center items-center py-3 px-6 h-12 lg:w-40"
          >
            <ChevronLeft className="size-5" />
            Back
          </Button>

          <span className="text-xs text-muted-foreground">
            Step {step + 1} of {STEPS.length}
          </span>

          {canGoNext ? (
            <Button
              type="button"
              onClick={handleNext}
              className="flex gap-1 justify-center items-center py-3 px-6 h-12 lg:w-40"
            >
              <span>Next</span>
              <ChevronRight className="size-5" />
            </Button>
          ) : (
            <Button
              type="submit"
              className="flex gap-1 justify-center items-center py-3 px-6 h-12 lg:w-40"
            >
              <CheckIcon className="size-5" />
              Save Product
            </Button>
          )}
        </div>
      </form>
    </section>
  );
}

export type { FormInputs as ProductFormInput };
