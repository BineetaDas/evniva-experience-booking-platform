import * as yup from "yup";

export const categorySchema = yup.object({
  name: yup.string().trim().required("Please enter a category name."),

  description: yup
    .string()
    .trim()
    .required("Please provide a category description."),

  image: yup
    .string()
    .nullable()
    .defined()
    .test(
      "image-required",
      "Please upload a category image to continue.",
      (value) => Boolean(value),
    ),

  isActive: yup.boolean().required(),
});
