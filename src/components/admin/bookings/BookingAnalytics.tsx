
import { Box, Card, CardContent, Typography } from "@mui/material";
import { PieChart } from "@mui/x-charts/PieChart";

import type { AdminBooking } from "../../../types/interfaces/admin/booking.interface";

interface BookingAnalyticsProps {
  bookings: AdminBooking[];
}

const BookingAnalytics = ({ bookings }: BookingAnalyticsProps) => {
  const statusData = [
    {
      id: 0,
      value: bookings.filter((item) => item.status === "confirmed").length,
      label: "Confirmed",
      color: "#21865B",
    },
    {
      id: 1,
      value: bookings.filter((item) => item.status === "pending").length,
      label: "Pending",
      color: "#D99525",
    },
    {
      id: 2,
      value: bookings.filter((item) => item.status === "cancelled").length,
      label: "Cancelled",
      color: "#D94343",
    },
  ];

  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        bgcolor: "background.paper",
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Typography variant="h6" sx={{ fontWeight: 800 }}>
          Booking Status
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Overview of booking status
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: 1,
          }}
        >
          <PieChart
            height={240}
            series={[
              {
                data: statusData,
                innerRadius: 65,
                outerRadius: 95,
                paddingAngle: 3,
                cornerRadius: 4,
              },
            ]}
            slotProps={{
              legend: {
                direction: "horizontal",
                position: {
                  vertical: "bottom",
                  horizontal: "center",
                },
              },
            }}
          />
        </Box>
      </CardContent>
    </Card>
  );
};

export default BookingAnalytics;
