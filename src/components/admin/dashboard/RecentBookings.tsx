import {
  Box,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";

import { recentBookings } from "../../../services/json/admin/dashboard";
import AdminStatusChip from "../common/AdminStatusChip";

const RecentBookings = () => {
  const theme = useTheme();

  const statusColors = {
    upcoming: theme.palette.info.main,
    completed: theme.palette.success.main,
    cancelled: theme.palette.error.main,
  };

  const renderStatus = (status: keyof typeof statusColors) => (
    <AdminStatusChip status={status} color={statusColors[status]} />
  );

  return (
    <Paper
      elevation={0}
      sx={{
        minWidth: 0,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        overflow: "hidden",
        bgcolor: "background.paper",
      }}
    >
      <Box sx={{ p: { xs: 2, sm: 2.5 } }}>
        <Typography variant="h6" sx={{ fontWeight: 750 }}>
          Recent Bookings
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          A quick look at the latest booking records.
        </Typography>
      </Box>

      {/* Desktop and tablet table */}
      <TableContainer
        sx={{
          display: { xs: "none", md: "block" },
          width: "100%",
        }}
      >
        <Table>
          <TableHead>
            <TableRow
              sx={{ bgcolor: alpha(theme.palette.primary.main, 0.045) }}
            >
              {[
                "Booking ID",
                "Experience",
                "Category",
                "Date",
                "Amount",
                "Status",
              ].map((heading) => (
                <TableCell
                  key={heading}
                  sx={{
                    fontWeight: 800,
                    color: "text.secondary",
                    fontSize: 12,
                    whiteSpace: "nowrap",
                  }}
                >
                  {heading}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {recentBookings.map((booking) => (
              <TableRow
                key={booking.id}
                hover
                sx={{
                  "&:last-child td": { borderBottom: 0 },
                }}
              >
                <TableCell>
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: 750,
                      color: "primary.light",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {booking.id}
                  </Typography>
                </TableCell>

                <TableCell>
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 700, minWidth: 150 }}
                  >
                    {booking.title}
                  </Typography>
                </TableCell>

                <TableCell>
                  <Typography variant="body2" color="text.secondary">
                    {booking.category}
                  </Typography>
                </TableCell>

                <TableCell>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ whiteSpace: "nowrap" }}
                  >
                    {booking.date}
                  </Typography>
                </TableCell>

                <TableCell>
                  <Typography variant="body2" sx={{ fontWeight: 750 }}>
                    ₹{booking.totalAmount.toLocaleString("en-IN")}
                  </Typography>
                </TableCell>

                <TableCell>{renderStatus(booking.status)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Mobile booking cards */}
      <Stack
        spacing={1.5}
        sx={{
          display: { xs: "flex", md: "none" },
          px: 2,
          pb: 2,
        }}
      >
        {recentBookings.map((booking) => (
          <Box
            key={booking.id}
            sx={{
              p: 1.75,
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 2.5,
              minWidth: 0,
            }}
          >
            <Stack
              direction="row"
              sx={{
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: 1,
              }}
            >
              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Typography
                  variant="caption"
                  sx={{
                    color: "primary.light",
                    fontWeight: 800,
                    overflowWrap: "anywhere",
                  }}
                >
                  {booking.id}
                </Typography>

                <Typography variant="body2" sx={{ mt: 0.5, fontWeight: 750 }}>
                  {booking.title}
                </Typography>
              </Box>

              {renderStatus(booking.status)}
            </Stack>

            <Stack
              direction="row"
              sx={{
                mt: 1.5,
                justifyContent: "space-between",
                alignItems: "center",
                gap: 1,
                flexWrap: "wrap",
              }}
            >
              <Typography variant="caption" color="text.secondary">
                {booking.category} · {booking.date}
              </Typography>

              <Typography variant="body2" sx={{ fontWeight: 800 }}>
                ₹{booking.totalAmount.toLocaleString("en-IN")}
              </Typography>
            </Stack>
          </Box>
        ))}
      </Stack>
    </Paper>
  );
};

export default RecentBookings;
