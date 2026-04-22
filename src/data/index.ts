export * from "./brands";
export * from "./categories";
export * from "./orders";
export * from "./products";

export const years = [
  2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016,
];

interface AttributeLabel {
  label: string;
  value: string;
}

export const laptopAttributes: AttributeLabel[] = [
  { label: "Memory", value: "memory" },
  { label: "Storage", value: "storage" },
  { label: "Screen Size", value: "screenSize" },
  { label: "Processor Model", value: "processor" },
  { label: "Colour", value: "colour" },
];

export const phoneAttributes: AttributeLabel[] = [
  { label: "Storage", value: "storage" },
  { label: "Screen Size", value: "screenSize" },
  { label: "Processor Model", value: "processor" },
  { label: "Colour", value: "colour" },
];

export const tabletAttributes: AttributeLabel[] = [
  { label: "Storage", value: "storage" },
  { label: "Screen Size", value: "screenSize" },
  { label: "Processor Model", value: "processor" },
  { label: "Colour", value: "colour" },
];
