import * as yup from "yup";
import type { SignUpRole } from "../../types/interfaces/auth/register.interface";

export const signupSchema = yup.object({
  name: yup.string().trim().required("Name is required"),

  email: yup
    .string()
    .email("Please enter a valid email address")
    .required("Email is required"),

  phone: yup
    .string()
    .required("Phone number is required")
    .matches(/^[0-9]{10}$/, "Please enter a valid 10-digit phone number"),

  password: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),

  confirmPassword: yup
    .string()
    .required("Please confirm your password")
    .oneOf([yup.ref("password")], "Passwords do not match"),

  role: yup
    .mixed<SignUpRole>()
    .oneOf(["user", "organizer"], "Please select a valid account type")
    .required("Please select an account type"),
});
