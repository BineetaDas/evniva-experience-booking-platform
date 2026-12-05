interface ExperienceInput {
  name:
    | "title"
    | "slug"
    | "shortDescription"
    | "description"
    | "location"
    | "price"
    | "startDate"
    | "endDate"
    | "startTime"
    | "endTime";
  label: string;
  type: string;
  placeholder: string;
  multiline?: boolean;
  minRows?: number;
}

export const experienceInputData: ExperienceInput[] = [
  {
    name: "title",
    label: "Experience Title",
    type: "text",
    placeholder: "e.g. Live Music Concert",
  },
  {
    name: "slug",
    label: "Slug",
    type: "text",
    placeholder: "e.g. live-music-concert",
  },
  {
    name: "shortDescription",
    label: "Short Description",
    type: "text",
    placeholder: "Write a short overview of this experience...",
    multiline: true,
    minRows: 2,
  },
  {
    name: "description",
    label: "Description",
    type: "text",
    placeholder: "Provide complete details about this experience...",
    multiline: true,
    minRows: 4,
  },
  {
    name: "location",
    label: "Location",
    type: "text",
    placeholder: "Enter experience venue or location",
  },
  {
    name: "price",
    label: "Ticket Price",
    type: "number",
    placeholder: "Enter ticket price",
  },
  {
    name: "startDate",
    label: "Start Date",
    type: "date",
    placeholder: "",
  },
  {
    name: "endDate",
    label: "End Date",
    type: "date",
    placeholder: "",
  },
  {
    name: "startTime",
    label: "Start Time",
    type: "time",
    placeholder: "",
  },
  {
    name: "endTime",
    label: "End Time",
    type: "time",
    placeholder: "",
  },
];