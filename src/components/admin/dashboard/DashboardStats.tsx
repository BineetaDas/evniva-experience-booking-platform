import { alpha, useTheme } from "@mui/material/styles";
import { Box, Card, CardContent, Stack, Typography } from "@mui/material";

import {
  Ticket,
  CalendarCheck,
  Clock3,
  Wallet,
  ArrowUpRight,
} from "lucide-react";

import { dashboardStats } from "../../../services/json/admin/dashboard";

const DashboardStats = () => {
  const theme = useTheme();

  const statsData = dashboardStats[0];

  const stats = [
    {
      title: "Total Experiences",
      value: statsData.totalExperiences,
      icon: Ticket,
      color: theme.palette.primary.light,
    },
    {
      title: "Total Bookings",
      value: statsData.totalBookings,
      icon: CalendarCheck,
      color: theme.palette.info.main,
    },
    {
      title: "Upcoming Bookings",
      value: statsData.upcomingBookings,
      icon: Clock3,
      color: theme.palette.warning.main,
    },
    {
      title: "Booking Value",
      value: `₹${statsData.bookingValue.toLocaleString("en-IN")}`,
      icon: Wallet,
      color: theme.palette.secondary.main,
    },
  ];

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "minmax(0, 1fr)",
          sm: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(4, minmax(0, 1fr))",
        },
        gap: { xs: 1.5, sm: 2 },
      }}
    >
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <Card
            key={stat.title}
            elevation={0}
            sx={{
              minWidth: 0,
              border: "1px solid",
              borderColor: "divider",
              bgcolor: "background.paper",
              transition: "border-color 0.2s ease, transform 0.2s ease",
              "&:hover": {
                transform: { sm: "translateY(-3px)" },
                borderColor: stat.color,
              },
            }}
          >
            <CardContent
              sx={{
                p: { xs: 2, sm: 2.5 },
                "&:last-child": {
                  pb: { xs: 2, sm: 2.5 },
                },
              }}
            >
              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: 2,
                    bgcolor: alpha(stat.color, 0.11),
                    color: stat.color,
                  }}
                >
                  <Icon size={20} />
                </Box>

                <ArrowUpRight size={17} color={theme.palette.text.secondary} />
              </Stack>

              <Typography
                variant="h4"
                sx={{
                  mt: 2,
                  fontWeight: 800,
                  fontSize: { xs: "1.65rem", sm: "1.85rem" },
                  color: "text.primary",
                  overflowWrap: "anywhere",
                }}
              >
                {stat.value}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5 }}
              >
                {stat.title}
              </Typography>
            </CardContent>
          </Card>
        );
      })}
    </Box>
  );
};

export default DashboardStats;
