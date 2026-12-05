import { NavLink, useNavigate } from "react-router-dom";

import {
  Box,
  Typography,
  Divider,
  Tooltip,
  useMediaQuery,
} from "@mui/material";

import {
  LayoutDashboard,
  Ticket,
  Tags,
  CalendarCheck,
  Users,
  Star,
  Globe,
  LogOut,
} from "lucide-react";

import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import { logoutUser } from "../../store/slice/auth.slice";

import logo from "../../assets/logo/evniva-logo.png";

const menuItems = [
  { title: "Dashboard", path: "/admin", icon: LayoutDashboard, end: true },
  { title: "Categories", path: "/admin/categories", icon: Tags },
  { title: "Experiences", path: "/admin/experiences", icon: Ticket },
  { title: "Bookings", path: "/admin/bookings", icon: CalendarCheck },
  { title: "Users", path: "/admin/users", icon: Users },
  { title: "Reviews & Ratings", path: "/admin/reviews", icon: Star },
];

const AdminSidebar = () => {
  const isMobile = useMediaQuery("(max-width: 899px)");

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const isLoading = useAppSelector((state) => state.auth.isLoading);

  const linkStyles = {
    display: "flex",
    alignItems: "center",
    gap: { xs: 0, md: 1.8 },
    justifyContent: { xs: "center", md: "flex-start" },
    px: { xs: 1, md: 2 },
    py: 1.5,
    mb: 0.8,
    borderRadius: 2,
    textDecoration: "none",
    color: "rgba(255,255,255,0.72)",
    transition: "all 0.2s ease",

    "&:hover": {
      bgcolor: "rgba(255,255,255,0.08)",
      color: "#ffffff",
    },

    "&.active": {
      bgcolor: "secondary.main",
      color: "#ffffff",
    },
  };

  const tooltipProps = {
    placement: "right" as const,
    arrow: true,
    disableHoverListener: !isMobile,
    disableFocusListener: !isMobile,
    disableTouchListener: !isMobile,
    enterTouchDelay: 0,
    leaveTouchDelay: 2000,
  };

  return (
    <>
      <Box
        component="aside"
        sx={{
          width: { xs: 64, sm: 76, md: 260 },
          minWidth: { xs: 64, sm: 76, md: 260 },
          height: "100vh",
          position: "sticky",
          top: 0,
          alignSelf: "flex-start",
          display: "flex",
          flexDirection: "column",
          bgcolor: "primary.main",
          color: "common.white",
          overflowY: "auto",
          overflowX: "hidden",
          flexShrink: 0,

          scrollbarWidth: "thin",
          scrollbarColor: "rgba(255,255,255,0.3) transparent",

          "&::-webkit-scrollbar": {
            width: "4px",
          },

          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "rgba(255,255,255,0.3)",
            borderRadius: 4,
          },

          "&::-webkit-scrollbar-track": {
            backgroundColor: "transparent",
          },
        }}
      >
        {/* Logo */}
        <Box
          sx={{
            height: { xs: 68, md: 85 },
            minHeight: { xs: 68, md: 85 },
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            px: { xs: 0.5, md: 3 },
          }}
        >
          <Box
            component="img"
            src={logo}
            alt="EVNIVA Logo"
            sx={{
              width: { xs: 42, sm: 48, md: 175 },
              height: { xs: 42, md: 55 },
              objectFit: "contain",
            }}
          />
        </Box>

        <Divider
          sx={{
            borderColor: "rgba(255,255,255,0.12)",
          }}
        />

        {/* Main Navigation */}
        <Box
          sx={{
            flex: 1,
            px: { xs: 0.75, md: 2 },
            py: 3,
          }}
        >
          <Typography
            sx={{
              display: { xs: "none", md: "block" },
              color: "rgba(255,255,255,0.55)",
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: 1.5,
              mb: 2,
              px: 1.5,
            }}
          >
            MAIN MENU
          </Typography>

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <Tooltip key={item.path} title={item.title} {...tooltipProps}>
                <Box
                  component={NavLink}
                  to={item.path}
                  end={item.end}
                  aria-label={item.title}
                  sx={linkStyles}
                >
                  <Icon size={19} />

                  <Typography
                    sx={{
                      display: { xs: "none", md: "block" },
                      fontSize: 13,
                      fontWeight: 700,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.title}
                  </Typography>
                </Box>
              </Tooltip>
            );
          })}
        </Box>

        {/* Bottom Navigation */}
        <Box
          sx={{
            px: { xs: 0.75, md: 2 },
            pb: 2,
            pt: 1,
            flexShrink: 0,
          }}
        >
          <Divider
            sx={{
              borderColor: "rgba(255,255,255,0.12)",
              mb: 2,
            }}
          />

          {/* Back to Website */}
          <Tooltip title="Back to Website" {...tooltipProps}>
            <Box
              component="a"
              href="/"
              aria-label="Back to Website"
              sx={linkStyles}
            >
              <Globe size={19} />

              <Typography
                sx={{
                  display: { xs: "none", md: "block" },
                  fontSize: 13,
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                }}
              >
                Back to Website
              </Typography>
            </Box>
          </Tooltip>

          {/* Logout */}
          <Tooltip title="Logout" {...tooltipProps}>
            <Box
              onClick={() => {
                if (isLoading) return;

                dispatch(logoutUser())
                  .unwrap()
                  .then(() => {
                    toast.success("Admin logged out successfully!");
                    navigate("/", { replace: true });
                  })
                  .catch((error) => {
                    toast.error(
                      typeof error === "string" ? error : "Logout failed",
                    );
                  });
              }}
              aria-label="Logout"
              sx={{
                ...linkStyles,
                color: "secondary.light",
                cursor: isLoading ? "not-allowed" : "pointer",
                opacity: isLoading ? 0.6 : 1,

                "&:hover": {
                  bgcolor: "rgba(255,90,54,0.12)",
                  color: "secondary.light",
                },
              }}
            >
              <LogOut size={19} />

              <Typography
                sx={{
                  display: { xs: "none", md: "block" },
                  fontSize: 13,
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                }}
              >
                {isLoading ? "Logging out..." : "Logout"}
              </Typography>
            </Box>
          </Tooltip>
        </Box>
      </Box>
    </>
  );
};

export default AdminSidebar;
