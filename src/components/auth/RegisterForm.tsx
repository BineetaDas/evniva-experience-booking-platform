
import { Box, Button, CircularProgress, MenuItem } from "@mui/material";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import DynamicInput from "../common/DynamicInput";

import type { SignUpData } from "../../types/interfaces/auth/register.interface";

import { signupSchema } from "../../services/validation/signup.validation";
import { signupInputData } from "../../services/json/auth/signup.json";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { registeruser } from "../../store/slice/auth.slice";

import { toast } from "sonner";

const RegisterForm = () => {
  const dispatch = useAppDispatch();

  const { isLoading } = useAppSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpData>({
    resolver: yupResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      role: "user",
    },
  });

  const onSubmit = async (data: SignUpData) => {
    try {
      await dispatch(registeruser(data)).unwrap();

      toast.success(
        data.role === "organizer"
          ? "Organizer account created successfully!"
          : "Account created successfully!",
      );
    } catch (error) {
      console.log("Register Error:", error);

      const errorMessage =
        typeof error === "string" ? error.toLowerCase() : "";

      if (
        errorMessage.includes("already exists") ||
        errorMessage.includes("already registered") ||
        errorMessage.includes("user_already_exists")
      ) {
        toast.error(
          "This account already exists. Please log in or use different details.",
        );
      } else if (typeof error === "string") {
        toast.error(error);
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        width: "100%",
        pt: 2,
        fontFamily: "Manrope, sans-serif",
      }}
    >
      {signupInputData.map((input) => (
        <DynamicInput
          key={input.name}
          label={input.label}
          type={input.type}
          placeholder={input.placeholder}
          error={!!errors[input.name]}
          helperText={errors[input.name]?.message}
          register={register(input.name)}
        />
      ))}

      <DynamicInput
        label="Account Type"
        type="text"
        placeholder="Select account type"
        register={register("role")}
        error={!!errors.role}
        helperText={errors.role?.message}
        select
      >
        <MenuItem value="user">User</MenuItem>
        <MenuItem value="organizer">Organizer</MenuItem>
      </DynamicInput>

      <Button
        variant="contained"
        type="submit"
        fullWidth
        disabled={isLoading}
        sx={{
          py: 1.4,
          borderRadius: 2,
          fontFamily: "Manrope, sans-serif",
          fontWeight: 700,
          fontSize: "1rem",
          letterSpacing: "0.3px",
          textTransform: "none",
          backgroundColor: "primary.main",
          color: "primary.contrastText",
          boxShadow: "0 3px 10px rgba(6, 39, 42, 0.10)",
          overflow: "hidden",
          position: "relative",
          transition: "all 0.25s ease",

          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: "-120%",
            width: "70%",
            height: "100%",
            background:
              "linear-gradient(120deg, transparent, rgba(255,255,255,0.25), transparent)",
            transform: "skewX(-20deg)",
            transition: "left 0.6s ease",
          },

          "&:hover": {
            backgroundColor: "primary.main",
            boxShadow: "0 5px 14px rgba(6, 39, 42, 0.16)",
            transform: "translateY(-1px)",

            "&::before": {
              left: "150%",
            },
          },

          "&:active": {
            transform: "translateY(0)",
          },

          "&:disabled": {
            backgroundColor: "primary.main",
            color: "primary.contrastText",
            opacity: 0.65,
            boxShadow: "none",
          },
        }}
      >
        {isLoading ? (
          <CircularProgress size={24} color="inherit" />
        ) : (
          "Create Account"
        )}
      </Button>
    </Box>
  );
};

export default RegisterForm;
