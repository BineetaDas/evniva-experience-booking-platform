import { Box, Button, CircularProgress } from "@mui/material";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import DynamicInput from "../common/DynamicInput";

import type { LoginPayload } from "../../types/interfaces/auth/login.interface";

import { loginSchema } from "../../services/validation/login.validation";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import { loginuser } from "../../store/slice/auth.slice";

import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { loginInputData } from "../../services/json/auth/login.json";

const LoginForm = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { isLoading } = useAppSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginPayload>({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = async (data: LoginPayload) => {
    try {
      const response = await dispatch(loginuser(data)).unwrap();

      console.log("Login Response:", response);

      if (response?.success) {
        reset();

        if (response.data?.role === "admin") {
          toast.success("Welcome back, Admin!");
          navigate("/admin", { replace: true });
        } else if (response.data?.role === "organizer") {
          toast.success("Welcome back, Organizer!");
          navigate("/organizer", { replace: true });
        } else {
          toast.success("Login successful! Welcome back.");
          navigate("/", { replace: true });
        }
      } else {
        toast.error(response?.message);
      }
    } catch (error) {
      console.log("Login Error:", error);

      if (typeof error === "string") {
        toast.error(error);
      } else {
        toast.error("Login failed. Please try again.");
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
        gap: 2.5,
        width: "100%",
        pt: 2,
        fontFamily: "Manrope, sans-serif",
      }}
    >
      {loginInputData.map((input) => (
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

      <Button
        variant="contained"
        type="submit"
        fullWidth
        disabled={isLoading}
        sx={{
          mt: 0.5,
          py: 1.6,
          borderRadius: 2,
          fontFamily: "Manrope, sans-serif",
          fontWeight: 700,
          fontSize: "0.95rem",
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
        {isLoading ? <CircularProgress size={22} color="inherit" /> : "Sign In"}
      </Button>
    </Box>
  );
};

export default LoginForm;
