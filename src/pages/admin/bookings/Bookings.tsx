
import { Box, Stack } from "@mui/material";

import AdminPageHeader from "../../../components/admin/common/AdminPageHeader";
import BookingStats from "../../../components/admin/bookings/BookingStats";
import BookingTrends from "../../../components/admin/bookings/BookingTrends";
import BookingAnalytics from "../../../components/admin/bookings/BookingAnalytics";
import BookingTable from "../../../components/admin/bookings/BookingTable";

import { bookingsData } from "../../../services/json/admin/bookings";

const AdminBookings = () => {
  const handleView = () => {};
  const handleDelete = () => {};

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
        <AdminPageHeader
          title="Bookings"
          subtitle="Manage and monitor all customer bookings"
        />

        <BookingStats bookings={bookingsData} />

        {/* Booking Charts */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "minmax(0, 1.85fr) minmax(280px, 1fr)",
            },
            gap: 2.5,
            alignItems: "stretch",
            minWidth: 0,
          }}
        >
          <BookingTrends />
          <BookingAnalytics bookings={bookingsData} />
        </Box>

        <BookingTable
          bookings={bookingsData}
          onView={handleView}
          onDelete={handleDelete}
        />
      </Stack>
    </Box>
  );
};

export default AdminBookings;
