
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Avatar,
  IconButton,
  Badge,
  Divider,
} from "@mui/material";

import {
  Bell,
  Search,
  ChevronDown,
} from "lucide-react";

const OrganizerNavbar = () => {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "background.paper",
        color: "text.primary",
        borderBottom: "1px solid",
        borderColor: "divider",
        zIndex: 1100,
        width: "100%",
      }}
    >
      <Toolbar
        sx={{
          minHeight: {
            xs: "64px !important",
            sm: "68px !important",
            md: "72px !important",
          },
          px: { xs: 1.5, sm: 2.5, md: 4 },
          display: "flex",
          justifyContent: "space-between",
          gap: 1,
        }}
      >
        {/* Left Section */}
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography
            noWrap
            sx={{
              fontFamily: '"DM Serif Display", serif',
              fontSize: { xs: 18, sm: 21, md: 24 },
              fontWeight: 400,
              color: "primary.light",
              lineHeight: 1.25,
            }}
          >
            Welcome Back!
          </Typography>

          <Typography
            noWrap
            sx={{
              display: { xs: "none", sm: "block" },
              fontFamily: "Manrope, sans-serif",
              fontSize: { sm: 11, md: 12 },
              color: "text.secondary",
              mt: 0.4,
            }}
          >
            Manage your experiences and bookings.
          </Typography>
        </Box>

        {/* Right Section */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 0.7, sm: 1.2, md: 1.5 },
            flexShrink: 0,
          }}
        >
          {/* Search */}
          <IconButton
            aria-label="Search"
            sx={{
              display: { xs: "none", sm: "inline-flex" },
              width: { sm: 36, md: 40 },
              height: { sm: 36, md: 40 },
              borderRadius: 2,
              color: "text.secondary",
              bgcolor: "rgba(6, 39, 42, 0.04)",
              "&:hover": {
                bgcolor: "rgba(6, 39, 42, 0.09)",
                color: "primary.main",
              },
            }}
          >
            <Search size={19} />
          </IconButton>

          {/* Notifications */}
          <IconButton
            aria-label="Notifications"
            sx={{
              width: { xs: 34, sm: 38, md: 40 },
              height: { xs: 34, sm: 38, md: 40 },
              borderRadius: 2,
              color: "text.secondary",
              bgcolor: "rgba(6, 39, 42, 0.04)",
              "&:hover": {
                bgcolor: "rgba(6, 39, 42, 0.09)",
                color: "primary.main",
              },
            }}
          >
            <Badge
              variant="dot"
              color="error"
              overlap="circular"
              anchorOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
            >
              <Bell size={19} />
            </Badge>
          </IconButton>

          <Divider
            orientation="vertical"
            flexItem
            sx={{
              mx: { xs: 0.3, sm: 0.7, md: 1 },
              borderColor: "divider",
            }}
          />

          {/* Organizer Profile */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 0.5, sm: 1, md: 1.2 },
              cursor: "pointer",
              minWidth: 0,
            }}
          >
            <Avatar
              sx={{
                width: { xs: 33, sm: 37, md: 40 },
                height: { xs: 33, sm: 37, md: 40 },
                bgcolor: "primary.main",
                color: "#FFFDF8",
                fontFamily: "Manrope, sans-serif",
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              OR
            </Avatar>

            <Box
              sx={{
                display: { xs: "none", sm: "block" },
                minWidth: 0,
              }}
            >
              <Typography
                noWrap
                sx={{
                  fontFamily: "Manrope, sans-serif",
                  fontSize: 13,
                  fontWeight: 700,
                  color: "text.primary",
                  lineHeight: 1.4,
                }}
              >
                Organizer User
              </Typography>

              <Typography
                noWrap
                sx={{
                  fontFamily: "Manrope, sans-serif",
                  fontSize: 11,
                  color: "text.secondary",
                  lineHeight: 1.4,
                }}
              >
                Organizer
              </Typography>
            </Box>

            <Box
              sx={{
                display: { xs: "none", sm: "flex" },
              }}
            >
              <ChevronDown size={17} color="#7C8988" />
            </Box>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default OrganizerNavbar;
