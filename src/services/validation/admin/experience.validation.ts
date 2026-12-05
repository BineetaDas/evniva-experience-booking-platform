import * as yup from "yup";

export const experienceValidationSchema = yup.object({
  title: yup.string().trim().required("Experience title is required"),

  slug: yup.string().trim().required("Slug is required"),

  categoryId: yup.string().required("Please select a category"),

  organizerId: yup.string().nullable().defined(),

  shortDescription: yup
    .string()
    .trim()
    .required("Short description is required"),

  description: yup.string().trim().required("Description is required"),

  thumbnail: yup.string().required("Experience image is required"),

  location: yup.string().trim().required("Location is required"),

  startDate: yup.string().required("Start date is required"),

  endDate: yup.string().nullable().defined(),

  startTime: yup.string().nullable().defined(),

  endTime: yup.string().nullable().defined(),

  price: yup
    .number()
    .typeError("Price must be a number")
    .min(0, "Price cannot be negative")
    .required("Ticket price is required"),

  status: yup
    .mixed<"draft" | "pending" | "published" | "rejected" | "inactive">()
    .oneOf(["draft", "pending", "published", "rejected", "inactive"])
    .required("Status is required"),

  isFeatured: yup.boolean().required(),
});
