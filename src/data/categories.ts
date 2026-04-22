import type { Category } from "@/types/category.types";

const categories: Category[] = [
  {
    id: "5e5025a4-c405-46c1-a97a-49b1e919b7fb",
    name: "electronics",
    slug: "electronics",
  },
  {
    id: "0ef55322-3412-433b-b863-860a1c45c1c5",
    name: "computer",
    slug: "computers",
    parentId: "5e5025a4-c405-46c1-a97a-49b1e919b7fb",
  },
  {
    id: "ae62919a-c76c-4179-9fc4-e8561a4db244",
    name: "laptop",
    slug: "laptops",
    parentId: "0ef55322-3412-433b-b863-860a1c45c1c5",
  },
  {
    id: "28f4f588-274c-4a1c-a18f-39ce7c42e79f",
    name: "phone",
    slug: "phones",
    parentId: "5e5025a4-c405-46c1-a97a-49b1e919b7fb",
  },
  {
    id: "7ba83f51-7482-467a-a66b-e1d500c99aa8",
    name: "tablet",
    slug: "tablets",
    parentId: "5e5025a4-c405-46c1-a97a-49b1e919b7fb",
  },
];

export { categories };
