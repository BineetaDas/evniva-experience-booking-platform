import { alpha, useTheme } from "@mui/material/styles";
import { Box, Card, CardContent, Stack, Typography } from "@mui/material";

import { Ticket, CircleCheck, Clock3, CalendarCheck } from "lucide-react";

import { organizerDashboardStats } from "../../../services/json/organizer/dashboard";

const OrganizerDashboardStats = () => {
  const theme = useTheme();

  const statsData = organizerDashboardStats[0];

  const stats = [
    {
      title: "Total Experiences",
      value: statsData.totalExperiences,
      icon: Ticket,
      color: theme.palette.primary.main,
    },
    {
      title: "Published",
      value: statsData.published,
      icon: CircleCheck,
      color: theme.palette.success.main,
    },
    {
      title: "Pending Review",
      value: statsData.pendingReview,
      icon: Clock3,
      color: theme.palette.warning.main,
    },
    {
      title: "Total Bookings",
      value: statsData.totalBookings,
      icon: CalendarCheck,
      color: theme.palette.info.main,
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
              border: "none",
              borderRadius: 3,
              bgcolor: alpha(stat.color, 0.055),
              transition: "transform 0.2s ease, background-color 0.2s ease",
              "&:hover": {
                transform: { sm: "translateY(-3px)" },
                bgcolor: alpha(stat.color, 0.09),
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
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontWeight: 500 }}
                >
                  {stat.title}
                </Typography>

                <Box
                  sx={{
                    width: 38,
                    height: 38,
                    borderRadius: 2,
                    display: "grid",
                    placeItems: "center",
                    bgcolor: alpha(stat.color, 0.12),
                    color: stat.color,
                  }}
                >
                  <Icon size={19} strokeWidth={2} />
                </Box>
              </Stack>

              <Typography
                variant="h4"
                sx={{
                  mt: 2,
                  fontWeight: 700,
                  fontSize: { xs: "1.65rem", sm: "1.85rem" },
                  lineHeight: 1.2,
                  color: "text.primary",
                }}
              >
                {stat.value}
              </Typography>

              <Box
                sx={{
                  mt: 1.5,
                  width: 32,
                  height: 3,
                  borderRadius: 5,
                  bgcolor: stat.color,
                }}
              />
            </CardContent>
          </Card>
        );
      })}
    </Box>
  );
};

export default OrganizerDashboardStats;
