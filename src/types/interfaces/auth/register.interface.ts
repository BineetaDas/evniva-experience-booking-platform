export type SignUpRole = "user" | "organizer";

export interface SignUpData {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  role: SignUpRole;
}

export interface SignupInputType {
  name: keyof SignUpData;
  label: string;
  type: string;
  placeholder: string;
}
