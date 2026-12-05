import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  IconButton,
  Select,
  MenuItem,
  Avatar,
} from "@mui/material";

import { Eye, Trash2 } from "lucide-react";

import type { BookingTableProps } from "../../../types/interfaces/admin/booking.interface";

import AdminPagination from "../common/AdminPagination";
import AdminStatusChip from "../common/AdminStatusChip";

const BookingTable = ({ bookings, onView, onDelete }: BookingTableProps) => {
  return (
    <Paper
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2.5,
        overflow: "hidden",
      }}
    >
      <TableContainer>
        <Table sx={{ minWidth: 1100 }}>
          <TableHead>
            <TableRow
              sx={{
                bgcolor: "rgba(6,39,42,0.035)",
                "& th": {
                  borderBottom: "1px solid",
                  borderColor: "divider",
                  py: 2,
                  px: 2,
                  fontSize: 12,
                  fontWeight: 700,
                  color: "text.secondary",
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                  whiteSpace: "nowrap",
                },
              }}
            >
              <TableCell>Booking ID</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Experience</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Booking Date</TableCell>
              <TableCell align="center">Tickets</TableCell>
              <TableCell>Amount</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {bookings.length > 0 ? (
              bookings.map((booking) => (
                <TableRow
                  key={booking._id}
                  hover
                  sx={{
                    "& td": {
                      py: 1.8,
                      px: 2,
                      borderBottom: "1px solid",
                      borderColor: "divider",
                    },
                    "&:hover": {
                      bgcolor: "rgba(6,39,42,0.025)",
                    },
                    "&:last-child td": {
                      borderBottom: 0,
                    },
                  }}
                >
                  {/* Booking ID */}
                  <TableCell>
                    <Typography
                      color="primary.main"
                      sx={{
                        fontSize: 13,
                        fontWeight: 700,
                      }}
                    >
                      {booking.bookingId}
                    </Typography>
                  </TableCell>

                  {/* Customer */}
                  <TableCell>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.2,
                      }}
                    >
                      <Avatar
                        sx={{
                          width: 36,
                          height: 36,
                          bgcolor: "rgba(6,39,42,0.09)",
                          color: "primary.main",
                          fontSize: 13,
                          fontWeight: 700,
                        }}
                      >
                        {booking.customerName
                          .split(" ")
                          .map((part) => part[0])
                          .slice(0, 2)
                          .join("")}
                      </Avatar>

                      <Box>
                        <Typography
                          color="text.primary"
                          sx={{
                            fontSize: 13,
                            fontWeight: 700,
                          }}
                        >
                          {booking.customerName}
                        </Typography>

                        <Typography
                          color="text.secondary"
                          sx={{
                            fontSize: 11,
                          }}
                        >
                          {booking.customerEmail}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>

                  {/* Experience */}
                  <TableCell>
                    <Typography
                      color="text.primary"
                      sx={{
                        fontSize: 13,
                        fontWeight: 600,
                      }}
                    >
                      {booking.experienceName}
                    </Typography>
                  </TableCell>

                  {/* Category */}
                  <TableCell>
                    <Typography
                      color="text.secondary"
                      sx={{
                        fontSize: 12,
                        fontWeight: 600,
                        textTransform: "capitalize",
                      }}
                    >
                      {booking.category}
                    </Typography>
                  </TableCell>

                  {/* Booking Date */}
                  <TableCell>
                    <Typography color="text.secondary" sx={{ fontSize: 12 }}>
                      {new Date(booking.bookingDate).toLocaleDateString(
                        "en-IN",
                        {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        },
                      )}
                    </Typography>
                  </TableCell>

                  {/* Tickets */}
                  <TableCell align="center">
                    <Typography
                      sx={{
                        fontSize: 13,
                        fontWeight: 600,
                      }}
                    >
                      {booking.tickets}
                    </Typography>
                  </TableCell>

                  {/* Amount */}
                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 13,
                        fontWeight: 700,
                      }}
                    >
                      ₹{booking.amount.toLocaleString("en-IN")}
                    </Typography>
                  </TableCell>

                  {/* Status */}
                  <TableCell>
                    <AdminStatusChip
                      status={booking.status}
                      color={
                        booking.status === "confirmed"
                          ? "success"
                          : booking.status === "pending"
                            ? "warning"
                            : "error"
                      }
                    />
                  </TableCell>

                  {/* Actions */}
                  <TableCell align="center">
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: 0.5,
                      }}
                    >
                      <IconButton
                        size="small"
                        onClick={() => onView(booking)}
                        sx={{
                          width: 33,
                          height: 33,
                          color: "text.secondary",
                          borderRadius: 1.5,
                          "&:hover": {
                            color: "primary.main",
                            bgcolor: "rgba(6,39,42,0.08)",
                          },
                        }}
                      >
                        <Eye size={17} />
                      </IconButton>

                      <IconButton
                        size="small"
                        onClick={() => onDelete(booking)}
                        sx={{
                          width: 33,
                          height: 33,
                          color: "text.secondary",
                          borderRadius: 1.5,
                          "&:hover": {
                            color: "error.main",
                            bgcolor: "rgba(217,67,67,0.08)",
                          },
                        }}
                      >
                        <Trash2 size={17} />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={9} align="center" sx={{ py: 5 }}>
                  <Typography color="text.secondary" sx={{ fontSize: 13 }}>
                    No bookings found
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <Box
        sx={{
          px: { xs: 2, sm: 2.5 },
          py: 2,
          borderTop: "1px solid",
          borderColor: "divider",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        {/* Rows Per Page */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            flexWrap: "wrap",
          }}
        >
          <Typography
            sx={{
              fontSize: 12,
              color: "text.secondary",
            }}
          >
            Showing
          </Typography>

          <Select
            size="small"
            defaultValue={10}
            sx={{
              height: 32,
              minWidth: 65,
              "& .MuiSelect-select": {
                py: 0.7,
              },
            }}
          >
            <MenuItem value={5}>5</MenuItem>
            <MenuItem value={10}>10</MenuItem>
            <MenuItem value={20}>20</MenuItem>
          </Select>

          <Typography
            sx={{
              fontSize: 12,
              color: "text.secondary",
            }}
          >
            of {bookings.length} bookings
          </Typography>
        </Box>

        <AdminPagination page={1} count={2} onChange={() => {}} />
      </Box>
    </Paper>
  );
};

export default BookingTable;
