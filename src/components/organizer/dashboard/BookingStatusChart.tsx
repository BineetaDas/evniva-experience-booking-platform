import { Box, Paper, Typography } from "@mui/material";

import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

import type { ChartOptions } from "chart.js";

import { Doughnut } from "react-chartjs-2";

import { bookingStatusData } from "../../../services/json/organizer/dashboard";

ChartJS.register(ArcElement, Tooltip, Legend);

const statusColors = ["#21865b", "#d99525", "#d94343"];

const BookingStatusChart = () => {
  const totalBookings = bookingStatusData.reduce(
    (total, item) => total + item.count,
    0,
  );

  const data = {
    labels: bookingStatusData.map((item) => item.status),
    datasets: [
      {
        data: bookingStatusData.map((item) => item.count),
        backgroundColor: statusColors,
        borderWidth: 0,
        hoverOffset: 5,
        spacing: 3,
        borderRadius: 5,
      },
    ],
  };

  const options: ChartOptions<"doughnut"> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "76%",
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
      <Box sx={{ mb: 2.5 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, fontSize: "1rem" }}>
          Booking Status
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Booking distribution
        </Typography>
      </Box>

      <Box
        sx={{
          height: 220,
          maxWidth: 250,
          mx: "auto",
          position: "relative",
        }}
      >
        <Doughnut data={data} options={options} />

        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            pointerEvents: "none",
          }}
        >
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: "text.primary",
              lineHeight: 1.2,
            }}
          >
            {totalBookings}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            Total Bookings
          </Typography>
        </Box>
      </Box>

      <Box sx={{ mt: 2 }}>
        {bookingStatusData.map((item, index) => {
          const percentage = ((item.count / totalBookings) * 100).toFixed(1);

          return (
            <Box
              key={item.status}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                py: 1.25,
                borderBottom:
                  index !== bookingStatusData.length - 1 ? "1px solid" : "none",
                borderColor: "divider",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
                <Box
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    bgcolor: statusColors[index],
                    flexShrink: 0,
                  }}
                />

                <Typography variant="body2" color="text.secondary">
                  {item.status}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ minWidth: 42, textAlign: "right" }}
                >
                  {percentage}%
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                    minWidth: 28,
                    textAlign: "right",
                  }}
                >
                  {item.count}
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Paper>
  );
};

export default BookingStatusChart;
