import { Box, Paper, Typography } from "@mui/material";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import type { ChartOptions } from "chart.js";

import { Line } from "react-chartjs-2";

import { bookingTrends } from "../../../services/json/organizer/dashboard";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
);

const BookingTrends = () => {
  const data = {
    labels: bookingTrends.map((item) => item.day),
    datasets: [
      {
        label: "Bookings",
        data: bookingTrends.map((item) => item.bookings),
        borderColor: "#16494b",
        backgroundColor: "rgba(22, 73, 75, 0.10)",
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointHoverRadius: 6,
        pointBackgroundColor: "#16494b",
        pointBorderColor: "#fffdf8",
        pointBorderWidth: 2,
        borderWidth: 2.5,
      },
    ],
  };

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      intersect: false,
      mode: "index",
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "#06272a",
        titleColor: "#fffdf8",
        bodyColor: "#fffdf8",
        padding: 12,
        cornerRadius: 8,
        displayColors: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        border: {
          display: false,
        },
        ticks: {
          precision: 0,
          color: "#7c8988",
          padding: 10,
        },
        grid: {
          color: "rgba(124, 137, 136, 0.12)",
        },
      },
      x: {
        border: {
          display: false,
        },
        ticks: {
          color: "#7c8988",
        },
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, sm: 2.5 },
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        bgcolor: "background.paper",
        height: "100%",
        minWidth: 0,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 600, fontSize: "1rem" }}>
            Booking Trends
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Booking activity over the last 7 days
          </Typography>
        </Box>

        <Box
          sx={{
            px: 1.5,
            py: 0.75,
            borderRadius: 2,
            bgcolor: "rgba(22, 73, 75, 0.08)",
            color: "#16494b",
            whiteSpace: "nowrap",
          }}
        >
          <Typography variant="caption" sx={{ fontWeight: 600 }}>
            Last 7 days
          </Typography>
        </Box>
      </Box>

      <Box sx={{ height: 280, width: "100%", minWidth: 0 }}>
        <Line data={data} options={options} />
      </Box>
    </Paper>
  );
};

export default BookingTrends;
