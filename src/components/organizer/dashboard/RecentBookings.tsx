import { Box, Paper, Divider, Typography, Chip } from "@mui/material";

import { alpha, useTheme } from "@mui/material/styles";
import { CalendarDays } from "lucide-react";

import { recentBookings } from "../../../services/json/organizer/dashboard";

const RecentBookings = () => {
  const theme = useTheme();

  const desktopColumns = "0.9fr 1.8fr 1.3fr 0.8fr";

  const statusColors = {
    Confirmed: theme.palette.success.main,
    Pending: theme.palette.warning.main,
  };

  return (
    <Paper
      elevation={0}
      sx={{
        border: `1px solid ${theme.palette.divider}`,
        borderRadius: 3,
        overflow: "hidden",
        bgcolor: theme.palette.background.paper,
      }}
    >
      {/* Header */}
      <Box
        sx={{
          px: { xs: 2, sm: 2.5 },
          py: 2.2,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
        }}
      >
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 600, fontSize: "1rem" }}>
            Recent Bookings
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Latest bookings across your experiences
          </Typography>
        </Box>
      </Box>

      {/* Desktop Table */}
      <Box
        sx={{
          display: { xs: "none", md: "block" },
          px: 2.5,
        }}
      >
        {/* Column Header */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: desktopColumns,
            columnGap: 2,
            alignItems: "center",
            py: 1.8,
          }}
        >
          {["Booking ID", "Customer", "Booking Date", "Status"].map(
            (heading) => (
              <Typography
                key={heading}
                sx={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: theme.palette.text.secondary,
                  letterSpacing: 0.3,
                  textTransform: "uppercase",
                }}
              >
                {heading}
              </Typography>
            ),
          )}
        </Box>

        <Divider />

        {/* Rows */}
        {recentBookings.map((booking, index) => (
          <Box key={booking.id}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: desktopColumns,
                columnGap: 2,
                alignItems: "center",
                py: 2,
              }}
            >
              {/* Booking ID */}
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: theme.palette.primary.main,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {booking.id}
              </Typography>

              {/* Customer */}
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  sx={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: theme.palette.text.primary,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {booking.customer}
                </Typography>

                <Typography
                  sx={{
                    fontSize: 12,
                    color: theme.palette.text.secondary,
                    mt: 0.3,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {booking.experience}
                </Typography>
              </Box>

              {/* Date */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  minWidth: 0,
                }}
              >
                <CalendarDays size={15} color={theme.palette.text.secondary} />

                <Typography
                  sx={{
                    fontSize: 13,
                    color: theme.palette.text.secondary,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {booking.date}
                </Typography>
              </Box>

              {/* Status */}
              <Chip
                label={booking.status}
                size="small"
                sx={{
                  width: 92,
                  justifyContent: "center",
                  fontSize: 12,
                  fontWeight: 600,
                  borderRadius: 1.5,
                  bgcolor: alpha(
                    statusColors[booking.status as keyof typeof statusColors],
                    0.1,
                  ),
                  color:
                    statusColors[booking.status as keyof typeof statusColors],
                  border: `1px solid ${alpha(
                    statusColors[booking.status as keyof typeof statusColors],
                    0.2,
                  )}`,
                }}
              />
            </Box>

            {index !== recentBookings.length - 1 && <Divider />}
          </Box>
        ))}
      </Box>

      {/* Mobile Layout */}
      <Box sx={{ display: { xs: "block", md: "none" } }}>
        {recentBookings.map((booking, index) => (
          <Box key={booking.id}>
            <Box
              sx={{
                px: 2,
                py: 2,
              }}
            >
              {/* Top Row */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: 1.5,
                }}
              >
                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: theme.palette.primary.main,
                    }}
                  >
                    {booking.id}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 14,
                      fontWeight: 600,
                      color: theme.palette.text.primary,
                      mt: 0.8,
                    }}
                  >
                    {booking.customer}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 12,
                      color: theme.palette.text.secondary,
                      mt: 0.4,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {booking.experience}
                  </Typography>
                </Box>

                <Chip
                  label={booking.status}
                  size="small"
                  sx={{
                    flexShrink: 0,
                    fontSize: 11,
                    fontWeight: 600,
                    borderRadius: 1.5,
                    bgcolor: alpha(
                      statusColors[booking.status as keyof typeof statusColors],
                      0.1,
                    ),
                    color:
                      statusColors[booking.status as keyof typeof statusColors],
                    border: `1px solid ${alpha(
                      statusColors[booking.status as keyof typeof statusColors],
                      0.2,
                    )}`,
                  }}
                />
              </Box>

              {/* Date */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  mt: 1.5,
                }}
              >
                <CalendarDays size={14} color={theme.palette.text.secondary} />

                <Typography
                  sx={{
                    fontSize: 12,
                    color: theme.palette.text.secondary,
                  }}
                >
                  {booking.date}
                </Typography>
              </Box>
            </Box>

            {index !== recentBookings.length - 1 && <Divider />}
          </Box>
        ))}
      </Box>
    </Paper>
  );
};

export default RecentBookings;
