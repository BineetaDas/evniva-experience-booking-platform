import { alpha, useTheme } from "@mui/material/styles";

import { Box, Card, CardContent, Typography } from "@mui/material";

import {
  ClipboardList,
  TicketCheck,
  Clock3,
  XCircle,
  ArrowUpRight,
} from "lucide-react";

import type { AdminBooking } from "../../../types/interfaces/admin/booking.interface";

interface BookingStatsProps {
  bookings: AdminBooking[];
}

const BookingStats = ({ bookings }: BookingStatsProps) => {
  const theme = useTheme();

  const stats = [
    {
      label: "Total Bookings",
      value: bookings.length,
      icon: ClipboardList,
      color: theme.palette.primary.main,
    },
    {
      label: "Confirmed",
      value: bookings.filter((booking) => booking.status === "confirmed")
        .length,
      icon: TicketCheck,
      color: theme.palette.success.main,
    },
    {
      label: "Pending",
      value: bookings.filter((booking) => booking.status === "pending").length,
      icon: Clock3,
      color: theme.palette.warning.main,
    },
    {
      label: "Cancelled",
      value: bookings.filter((booking) => booking.status === "cancelled")
        .length,
      icon: XCircle,
      color: theme.palette.error.main,
    },
  ];

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(4, minmax(0, 1fr))",
        },
        gap: { xs: 1.5, sm: 2 },
        width: "100%",
      }}
    >
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <Box key={stat.label} sx={{ minWidth: 0 }}>
            <Card
              elevation={0}
              sx={{
                minWidth: 0,
                minHeight: { xs: 125, sm: 145 },
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: 2.5,
                bgcolor: "background.paper",
                transition: "all 0.2s ease",

                "&:hover": {
                  borderColor: stat.color,
                  transform: "translateY(-2px)",
                },
              }}
            >
              <CardContent
                sx={{
                  minHeight: { xs: 125, sm: 145 },
                  boxSizing: "border-box",
                  p: { xs: 1.75, sm: 2 },

                  "&:last-child": {
                    pb: { xs: 1.75, sm: 2 },
                  },

                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                {/* Icon Row */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Box
                    sx={{
                      width: { xs: 34, sm: 40 },
                      height: { xs: 34, sm: 40 },
                      borderRadius: "50%",
                      display: "grid",
                      placeItems: "center",
                      bgcolor: alpha(stat.color, 0.1),
                      color: stat.color,
                    }}
                  >
                    <Icon size={18} />
                  </Box>

                  <ArrowUpRight
                    size={16}
                    color={theme.palette.text.secondary}
                  />
                </Box>

                {/* Stats Information */}
                <Box>
                  <Typography
                    sx={{
                      fontFamily: '"DM Serif Display", serif',
                      fontSize: { xs: 25, sm: 30 },
                      fontWeight: 400,
                      lineHeight: 1.15,
                      color: "text.primary",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {stat.value}
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.5,
                      fontSize: { xs: 11, sm: 13 },
                      fontWeight: 500,
                      lineHeight: 1.5,
                      color: "text.secondary",
                    }}
                  >
                    {stat.label}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Box>
        );
      })}
    </Box>
  );
};

export default BookingStats;
