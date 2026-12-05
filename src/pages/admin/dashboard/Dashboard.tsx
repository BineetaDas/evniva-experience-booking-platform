import { Box, Stack } from "@mui/material";

import DashboardHeader from "../../../components/admin/dashboard/DashboardHeader";
import DashboardStats from "../../../components/admin/dashboard/DashboardStats";
import CategoryOverview from "../../../components/admin/dashboard/CategoryOverview";
import BookingOverview from "../../../components/admin/dashboard/BookingOverview";
import RecentBookings from "../../../components/admin/dashboard/RecentBookings";
import PopularExperiences from "../../../components/admin/dashboard/PopularExperiences";

const Dashboard = () => {
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 1600,
        mx: "auto",
        px: { xs: 1.5, sm: 2.5, lg: 3.5 },
        py: { xs: 2, sm: 3 },
        minWidth: 0,
      }}
    >
      <Stack spacing={{ xs: 2.5, md: 3 }}>
        <DashboardHeader />

        <DashboardStats />

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              lg: "minmax(0, 1.25fr) minmax(300px, 0.75fr)",
            },
            gap: { xs: 2, md: 2.5 },
            alignItems: "stretch",
          }}
        >
          <CategoryOverview />
          <BookingOverview />
        </Box>

        <RecentBookings />

        <PopularExperiences />
      </Stack>
    </Box>
  );
};

export default Dashboard;
