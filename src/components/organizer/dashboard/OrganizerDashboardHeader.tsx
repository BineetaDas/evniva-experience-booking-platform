import { Box, Chip, Stack, Typography } from "@mui/material";
import { CalendarDays, LayoutDashboard } from "lucide-react";

const OrganizerDashboardHeader = () => {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      sx={{
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", sm: "center" },
        gap: 2,
        minWidth: 0,
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: "center", mb: 0.8 }}
        >
          <LayoutDashboard size={17} color="#16494B" />

          <Typography
            variant="overline"
            sx={{
              color: "primary.light",
              fontWeight: 800,
            }}
          >
            ORGANIZER OVERVIEW
          </Typography>
        </Stack>

        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,
            color: "text.primary",
            fontSize: { xs: "1.65rem", sm: "2rem" },
            lineHeight: 1.2,
          }}
        >
          Dashboard
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.7 }}>
          Manage your experiences and track bookings.
        </Typography>
      </Box>

      <Chip
        icon={<CalendarDays size={16} />}
        label="November 2026"
        variant="outlined"
        sx={{
          height: 38,
          px: 1,
          bgcolor: "background.paper",
          borderColor: "divider",
          "& .MuiChip-icon": {
            color: "primary.main",
          },
        }}
      />
    </Stack>
  );
};

export default OrganizerDashboardHeader;
