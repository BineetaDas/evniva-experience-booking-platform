
import { Card, CardContent, Typography, Box } from "@mui/material";
import { LineChart } from "@mui/x-charts/LineChart";

const BookingTrends = () => {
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
          Booking Trends
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Weekly booking activity
        </Typography>

        <Box sx={{ width: "100%", minWidth: 0 }}>
          <LineChart
            height={250}
            xAxis={[
              {
                scaleType: "point",
                data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
              },
            ]}
            series={[
              {
                data: [12, 18, 15, 25, 21, 34, 29],
                label: "Bookings",
                color: "#06272A",
                showMark: true,
              },
            ]}
            grid={{ horizontal: true }}
            margin={{ left: 45, right: 20, top: 15, bottom: 30 }}
          />
        </Box>
      </CardContent>
    </Card>
  );
};

export default BookingTrends;
