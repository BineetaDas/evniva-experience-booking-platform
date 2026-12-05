
import { Box, Stack } from "@mui/material";

import OrganizerDashboardHeader from "../../../components/organizer/dashboard/OrganizerDashboardHeader";
import OrganizerDashboardStats from "../../../components/organizer/dashboard/OrganizerDashboardStats";
import BookingTrends from "../../../components/organizer/dashboard/BookingTrends";
import BookingStatusChart from "../../../components/organizer/dashboard/BookingStatusChart";
import RecentBookings from "../../../components/organizer/dashboard/RecentBookings";
import YourExperiences from "../../../components/organizer/dashboard/YourExperiences";

const OrganizerDashboard = () => {
  return (
    <Box
      sx={{
        maxWidth: 1600,
        mx: "auto",
        px: { xs: 1.5, sm: 2.5, lg: 3.5 },
        py: { xs: 2, sm: 3 },
      }}
    >
      <Stack spacing={{ xs: 2.5, md: 3 }}>
        {/* Header */}
        <OrganizerDashboardHeader />

        {/* Dashboard Stats */}
        <OrganizerDashboardStats />

        {/* Booking Charts */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              lg: "minmax(0, 1.7fr) minmax(300px, 0.9fr)",
            },
            gap: 3,
            alignItems: "stretch",
          }}
        >
          <BookingTrends />
          <BookingStatusChart />
        </Box>

        {/* Recent Bookings */}
        <RecentBookings />

        {/* Your Experiences */}
        <YourExperiences />
      </Stack>
    </Box>
  );
};

export default OrganizerDashboard;
