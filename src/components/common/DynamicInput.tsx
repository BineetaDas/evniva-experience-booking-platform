import TextField from "@mui/material/TextField";
import type { SxProps, Theme } from "@mui/material/styles";
import type { UseFormRegisterReturn } from "react-hook-form";
import type { ReactNode } from "react";

interface DynamicInputProps {
  label: string;
  type: string;
  placeholder: string;
  register: UseFormRegisterReturn;
  error?: boolean;
  helperText?: string;
  multiline?: boolean;
  minRows?: number;
  size?: "small" | "medium";
  hideLabel?: boolean;
  select?: boolean;
  children?: ReactNode;
  sx?: SxProps<Theme>;
}

const DynamicInput = ({
  label,
  type,
  placeholder,
  register,
  error,
  helperText,
  multiline = false,
  minRows,
  size = "medium",
  hideLabel = false,
  select = false,
  children,
  sx,
}: DynamicInputProps) => {
  return (
    <TextField
      type={type}
      label={hideLabel ? undefined : label}
      placeholder={placeholder}
      {...register}
      error={error}
      helperText={helperText}
      multiline={multiline}
      minRows={minRows}
      fullWidth
      size={size}
      select={select}
      sx={sx}
    >
      {children}
    </TextField>
  );
};

export default DynamicInput;
