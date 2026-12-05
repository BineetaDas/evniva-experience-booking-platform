interface CategoryInput {
  name: "name" | "description";
  label: string;
  type: string;
  placeholder: string;
  multiline?: boolean;
  minRows?: number;
}

export const categoryInputData: CategoryInput[] = [
  {
    name: "name",
    label: "Category Name",
    type: "text",
    placeholder: "e.g. Movies, Activities, Live Events, Plays",
  },
  {
    name: "description",
    label: "Description",
    type: "text",
    placeholder:
      "Provide a brief overview of this category and the experiences it includes...",
    multiline: true,
    minRows: 3,
  },
];
