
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

import { Eye, Trash2, Star } from "lucide-react";

import type { ReviewTableProps } from "../../../types/interfaces/admin/review.interface";

import AdminPagination from "../common/AdminPagination";

const ReviewTable = ({ reviews, onView }: ReviewTableProps) => {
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
              <TableCell>Customer</TableCell>
              <TableCell>Experience</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Rating</TableCell>
              <TableCell>Review</TableCell>
              <TableCell>Review Date</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {reviews.length > 0 ? (
              reviews.map((review) => (
                <TableRow
                  key={review._id}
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
                  <TableCell>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.2,
                        minWidth: 175,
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
                        {review.userName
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
                          {review.userName}
                        </Typography>

                        <Typography
                          color="text.secondary"
                          sx={{ fontSize: 11 }}
                        >
                          {review.userEmail}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>

                  <TableCell>
                    <Typography
                      color="text.primary"
                      sx={{
                        fontSize: 13,
                        fontWeight: 600,
                        minWidth: 140,
                      }}
                    >
                      {review.experienceName}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography
                      color="text.secondary"
                      sx={{
                        fontSize: 12,
                        fontWeight: 600,
                        textTransform: "capitalize",
                      }}
                    >
                      {review.category}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 0.5,
                      }}
                    >
                      <Star size={15} fill="#D99525" color="#D99525" />

                      <Typography
                        sx={{
                          fontSize: 13,
                          fontWeight: 700,
                        }}
                      >
                        {review.rating}.0
                      </Typography>
                    </Box>
                  </TableCell>

                  <TableCell>
                    <Typography
                      color="text.secondary"
                      sx={{
                        fontSize: 12,
                        maxWidth: 190,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {review.comment}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography
                      color="text.secondary"
                      sx={{
                        fontSize: 12,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {new Date(review.reviewDate).toLocaleDateString(
                        "en-IN",
                        {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        },
                      )}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Box
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        px: 1.2,
                        py: 0.5,
                        borderRadius: 5,
                        fontSize: 11,
                        fontWeight: 700,
                        whiteSpace: "nowrap",

                        bgcolor:
                          review.status === "published"
                            ? "rgba(33,134,91,0.10)"
                            : review.status === "pending"
                              ? "rgba(217,149,37,0.12)"
                              : "rgba(124,137,136,0.12)",

                        color:
                          review.status === "published"
                            ? "success.main"
                            : review.status === "pending"
                              ? "warning.main"
                              : "text.secondary",
                      }}
                    >
                      {review.status.charAt(0).toUpperCase() +
                        review.status.slice(1)}
                    </Box>
                  </TableCell>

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
                        onClick={() => onView(review)}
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
                <TableCell colSpan={8} align="center" sx={{ py: 5 }}>
                  <Typography
                    color="text.secondary"
                    sx={{ fontSize: 13 }}
                  >
                    No reviews found
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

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
            of {reviews.length} reviews
          </Typography>
        </Box>

        <AdminPagination
          page={1}
          count={2}
          onChange={() => {}}
        />
      </Box>
    </Paper>
  );
};

export default ReviewTable;
