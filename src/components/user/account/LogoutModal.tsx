import React from "react";
import {
  Dialog,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  IconButton,
} from "@mui/material";
import { LogOut, X } from "lucide-react";

interface LogoutModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const LogoutModal: React.FC<LogoutModalProps> = ({
  open,
  onClose,
  onConfirm,
}) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: "16px",
            backgroundColor: "#fffdf8",
            padding: 1,
          },
        },
      }}
    >
      <DialogContent
        sx={{
          position: "relative",
          textAlign: "center",
          pt: 4,
        }}
      >
        {/* Close Button */}
        <IconButton
          onClick={onClose}
          aria-label="Close logout dialog"
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            color: "#7c8988",
          }}
        >
          <X size={20} />
        </IconButton>

        {/* Logout Icon */}
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#ff5a36]/10">
          <LogOut size={25} color="#ff5a36" />
        </div>

        {/* Modal Heading */}
        <Typography
          sx={{
            fontFamily: '"DM Serif Display", serif',
            fontSize: "26px",
            color: "#102022",
          }}
        >
          Confirm Logout
        </Typography>

        {/* Modal Description */}
        <Typography
          sx={{
            mt: 1,
            fontSize: 14,
            color: "#7c8988",
          }}
        >
          Are you sure you want to log out of your EVNIVA account?
        </Typography>
      </DialogContent>

      {/* Modal Actions */}
      <DialogActions
        sx={{
          justifyContent: "center",
          gap: 1.5,
          pb: 3,
        }}
      >
        <Button
          onClick={onClose}
          variant="outlined"
          sx={{
            borderColor: "#06272a",
            color: "#06272a",
            borderRadius: "10px",
            px: 3,
            "&:hover": {
              borderColor: "#0b3437",
              backgroundColor: "#06272a08",
            },
          }}
        >
          Cancel
        </Button>

        <Button
          onClick={onConfirm}
          variant="contained"
          color="secondary"
          startIcon={<LogOut size={16} />}
          sx={{
            borderRadius: "10px",
            px: 3,
            color: "#ffffff",
            boxShadow: "none",
            "&:hover": {
              backgroundColor: "#ff7a45",
              boxShadow: "none",
            },
          }}
        >
          Logout
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default LogoutModal;
