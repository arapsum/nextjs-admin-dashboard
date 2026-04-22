type Category = {
  id: string;
  name: CategoryKey;
  slug: string;
  parentId?: string;
};

type Attribute = {
  laptop: LaptopAttribute;
  phone: PhoneAttribute;
  electronics: ElectronicsAttribute;
  computer: ComputerAttribute;
  tablet: TabletAttribute;
};

type CategoryKey = keyof Attribute;

type LaptopAttribute = {
  colour: string;
  memory: string;
  storage: string;
  processor: string;
  screenSize: string;
};

type PhoneAttribute = {
  colour: string;
  storage: string;
  processor: string;
  screenSize: string;
  memory: string;
};

type TabletAttribute = {
  colour: string;
  storage: string;
  processor: string;
  screenSize: string;
  memory: string;
};

type ElectronicsAttribute = {};

type ComputerAttribute = {
  processor: string;
  memory: string;
};

export type {
  Attribute,
  Category,
  CategoryKey,
  ElectronicsAttribute,
  LaptopAttribute,
  PhoneAttribute,
  TabletAttribute,
};
