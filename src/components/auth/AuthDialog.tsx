import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";

import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import { closeAuthDialog, setAuthMode } from "../../store/slice/auth.slice";

const AuthDialog = () => {
  const dispatch = useAppDispatch();

  const { authDialog, authMode } = useAppSelector((state) => state.auth);

  return (
    <Dialog
      open={authDialog}
      onClose={() => dispatch(closeAuthDialog())}
      fullWidth
      maxWidth="xs"
      sx={{
        "& .MuiBackdrop-root": {
          backgroundColor: "rgba(6, 39, 42, 0.62)",
          backdropFilter: "blur(10px)",
        },
        "& .MuiDialog-paper": {
          borderRadius: "26px",
          overflow: "hidden",
          backgroundColor: "background.paper",
          border: "1px solid rgba(255,255,255,0.5)",
          boxShadow: "0 30px 90px rgba(6,39,42,0.28)",
          mx: 2,
        },
      }}
    >
      <DialogTitle
        component="div"
        sx={{
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(135deg, #06272A, #103D40)",
          color: "primary.contrastText",
          px: { xs: 3, sm: 3.5 },
          pt: 4,
          pb: 3.5,
        }}
      >
        <Box
          sx={{
            position: "absolute",
            width: 220,
            height: 220,
            borderRadius: "50%",
            top: -145,
            right: -90,
            background: "rgba(255,255,255,0.045)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            width: 130,
            height: 130,
            borderRadius: "50%",
            bottom: -95,
            right: 40,
            background: "rgba(255,90,54,0.08)",
          }}
        />

        <Box sx={{ position: "relative", zIndex: 1 }}>
          <Typography
            component="h2"
            sx={{
              fontFamily: "DM Serif Display, serif",
              fontSize: { xs: "1.85rem", sm: "2rem" },
              fontWeight: 400,
              letterSpacing: "-0.5px",
              lineHeight: 1.35,
            }}
          >
            {authMode === "LOGIN" ? "Welcome Back" : "Create Account"}
          </Typography>

          <Typography
            component="p"
            sx={{
              mt: 1,
              fontFamily: "Manrope, sans-serif",
              fontSize: "0.82rem",
              fontWeight: 400,
              letterSpacing: "0.15px",
              lineHeight: 1.8,
              color: "rgba(255,255,255,0.72)",
              maxWidth: 270,
            }}
          >
            Discover experiences worth remembering.
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              mt: 2.5,
            }}
          >
            <Box
              sx={{
                width: 30,
                height: 3,
                borderRadius: 5,
                backgroundColor: "#FF5A36",
              }}
            />

            <Box
              sx={{
                width: 9,
                height: 3,
                borderRadius: 5,
                backgroundColor: "rgba(255,255,255,0.3)",
              }}
            />

            <Box
              sx={{
                width: 9,
                height: 3,
                borderRadius: 5,
                backgroundColor: "rgba(255,255,255,0.18)",
              }}
            />
          </Box>
        </Box>
      </DialogTitle>

      <DialogContent
        sx={{
          backgroundColor: "background.default",
          px: { xs: 2.5, sm: 3.5 },
          pt: 0,
          pb: 0,

          overflowY: "auto",
          scrollbarWidth: "none",
          msOverflowStyle: "none",

          "&::-webkit-scrollbar": {
            display: "none",
            width: 0,
          },
        }}
      >
        <Box sx={{ pt: 2 }}>
          {authMode === "LOGIN" ? <LoginForm /> : <RegisterForm />}
        </Box>

        <Box
          sx={{
            mt: 3,
            pt: 2.5,
            pb: 2.5,
            borderTop: "1px solid",
            borderColor: "divider",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexWrap: "nowrap",
              gap: 0.5,
            }}
          >
            <Typography
              component="span"
              sx={{
                fontFamily: "Manrope, sans-serif",
                fontSize: "0.85rem",
                fontWeight: 400,
                color: "text.secondary",
                whiteSpace: "nowrap",
              }}
            >
              {authMode === "LOGIN"
                ? "Don't have an account?"
                : "Already have an account?"}
            </Typography>

            <Button
              size="small"
              onClick={() =>
                dispatch(setAuthMode(authMode === "LOGIN" ? "SIGNUP" : "LOGIN"))
              }
              className="transition-colors duration-200 hover:!text-[#FF5A36]/70 hover:!bg-transparent"
              sx={{
                fontFamily: "Manrope, sans-serif",
                color: "#FF5A36",
                fontWeight: 700,
                textTransform: "none",
                fontSize: "0.85rem",
                minWidth: "auto",
                p: 0,
                ml: 0.3,
                lineHeight: 1.5,
                borderRadius: 0,
                whiteSpace: "nowrap",

                "&:hover": {
                  backgroundColor: "transparent",
                },
              }}
            >
              {authMode === "LOGIN" ? "Register" : "Login"}
            </Button>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default AuthDialog;
