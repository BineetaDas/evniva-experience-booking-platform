import { alpha, useTheme } from "@mui/material/styles";
import { Box, Chip, Paper, Stack, Typography } from "@mui/material";

import { bookingOverview } from "../../../services/json/admin/dashboard";

const BookingOverview = () => {
  const theme = useTheme();

  const total = bookingOverview.reduce((sum, item) => sum + item.count, 0);

  const statusColors = {
    upcoming: theme.palette.info.main,
    completed: theme.palette.success.main,
    cancelled: theme.palette.error.main,
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, sm: 2.5 },
        minWidth: 0,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        height: "100%",
        bgcolor: "background.paper",
      }}
    >
      <Typography variant="h6" sx={{ fontWeight: 750 }}>
        Booking Overview
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
        Current booking status distribution.
      </Typography>

      <Box sx={{ my: { xs: 2.5, sm: 3 } }}>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 800,
            color: "text.primary",
            fontSize: { xs: "2.2rem", sm: "2.5rem" },
          }}
        >
          {String(total).padStart(2, "0")}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Total bookings
        </Typography>
      </Box>

      <Stack
        direction="row"
        sx={{
          height: 11,
          borderRadius: 5,
          overflow: "hidden",
          mb: 3,
          bgcolor: "action.hover",
        }}
      >
        {bookingOverview.map((item) => (
          <Box
            key={item.id}
            sx={{
              width: total ? `${(item.count / total) * 100}%` : 0,
              bgcolor: statusColors[item.id],
              transition: "width 0.3s ease",
            }}
          />
        ))}
      </Stack>

      <Stack spacing={2}>
        {bookingOverview.map((item) => (
          <Stack
            key={item.id}
            direction="row"
            sx={{
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1,
            }}
          >
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <Box
                sx={{
                  width: 9,
                  height: 9,
                  flexShrink: 0,
                  borderRadius: "50%",
                  bgcolor: statusColors[item.id],
                }}
              />

              <Typography variant="body2" color="text.secondary">
                {item.label}
              </Typography>
            </Stack>

            <Chip
              label={item.count}
              size="small"
              sx={{
                minWidth: 36,
                fontWeight: 700,
                bgcolor: alpha(statusColors[item.id], 0.1),
                color: statusColors[item.id],
              }}
            />
          </Stack>
        ))}
      </Stack>
    </Paper>
  );
};

export default BookingOverview;
