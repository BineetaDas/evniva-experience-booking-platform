import {
  Avatar,
  Box,
  Chip,
  IconButton,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";

import { Eye, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import type {
  AppwriteExperience,
  ExperienceTableProps,
} from "../../../types/interfaces/admin/experience.interface";

import type { ExperienceStatus } from "../../../types/type/admin/experience.type";

import { getExperienceImageUrlfns } from "../../../services/helper/api-functions/experience.function";

import AdminPagination from "../common/AdminPagination";

import {
  setExperiencePage,
  setExperienceLimit,
  deleteExperienceThunk,
  updateExperienceStatusThunk,
} from "../../../store/slice/admin/experience.slice";

const ExperienceTable = ({
  experiences,
  onView,
  onEdit,
}: ExperienceTableProps) => {
  const dispatch = useAppDispatch();

  const { page, limit, total } = useAppSelector((state) => state.experience);

  const categories = useAppSelector((state) => state.category.categories);

  const handleStatusChange = async (
    experience: AppwriteExperience,
    status: ExperienceStatus,
  ) => {
    if (experience.status === status) return;

    try {
      await dispatch(
        updateExperienceStatusThunk({
          experienceId: experience.$id,
          status,
        }),
      ).unwrap();

      toast.success("Experience status updated successfully");
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Failed to update experience status",
      );
    }
  };

  const handleDelete = async (experience: AppwriteExperience) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this experience?",
    );

    if (!isConfirmed) return;

    try {
      await dispatch(
        deleteExperienceThunk({
          experienceId: experience.$id,
          imageId: experience.thumbnail || null,
        }),
      ).unwrap();

      toast.success("Experience deleted successfully");
    } catch (error) {
      toast.error(
        typeof error === "string" ? error : "Failed to delete experience",
      );
    }
  };

  const formatDate = (date: string) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatPrice = (price: number) => {
    return price === 0 ? "Free" : `₹${price.toLocaleString("en-IN")}`;
  };

  const getCategoryName = (categoryId: string) => {
    return (
      categories.find((category) => category.$id === categoryId)?.name ||
      "Unknown Category"
    );
  };

  const getStatusStyles = (status: ExperienceStatus) => {
    switch (status) {
      case "published":
        return {
          color: "success.dark",
          bgcolor: "success.light",
        };

      case "pending":
        return {
          color: "warning.dark",
          bgcolor: "warning.light",
        };

      case "rejected":
        return {
          color: "error.dark",
          bgcolor: "error.light",
        };

      case "inactive":
        return {
          color: "text.secondary",
          bgcolor: "action.hover",
        };

      default:
        return {
          color: "text.secondary",
          bgcolor: "action.hover",
        };
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        overflow: "hidden",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        bgcolor: "background.paper",
      }}
    >
      <TableContainer
        sx={{
          overflowX: "auto",
          "&::-webkit-scrollbar": {
            display: "none",
          },
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        <Table sx={{ minWidth: 1150 }}>
          <TableHead>
            <TableRow
              sx={{
                bgcolor: "rgba(6,39,42,0.035)",
              }}
            >
              {[
                "Experience",
                "Category",
                "Location",
                "Start Date",
                "Price",
                "Status",
                "Featured",
                "Actions",
              ].map((heading) => (
                <TableCell
                  key={heading}
                  sx={{
                    py: 2,
                    px: 2,
                    borderBottom: "1px solid",
                    borderColor: "divider",
                    fontSize: 12,
                    fontWeight: 700,
                    color: "text.secondary",
                    letterSpacing: "0.5px",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                  }}
                >
                  {heading}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {experiences.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8}>
                  <Box sx={{ py: 6, textAlign: "center" }}>
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: 14,
                        color: "text.secondary",
                      }}
                    >
                      No experiences found.
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: 12,
                        color: "text.secondary",
                        mt: 0.5,
                      }}
                    >
                      Experiences will appear here once available.
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : (
              experiences.map((experience) => {
                const statusStyles = getStatusStyles(experience.status);

                return (
                  <TableRow
                    key={experience.$id}
                    sx={{
                      transition: "background-color 0.2s ease",
                      "&:hover": {
                        bgcolor: "rgba(6,39,42,0.025)",
                      },
                      "&:last-child td": {
                        borderBottom: 0,
                      },
                    }}
                  >
                    <TableCell sx={{ py: 1.8, px: 2 }}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1.5,
                          minWidth: 200,
                        }}
                      >
                        <Avatar
                          src={
                            experience.thumbnail
                              ? getExperienceImageUrlfns(
                                  experience.thumbnail,
                                ) || undefined
                              : undefined
                          }
                          alt={experience.title}
                          variant="rounded"
                          sx={{
                            width: 48,
                            height: 48,
                            borderRadius: 1.5,
                            bgcolor: "background.default",
                            border: "1px solid",
                            borderColor: "divider",
                            color: "primary.main",
                            fontSize: 14,
                            fontWeight: 700,
                            flexShrink: 0,
                          }}
                        >
                          {experience.title.charAt(0).toUpperCase()}
                        </Avatar>

                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            sx={{
                              fontSize: 13,
                              fontWeight: 700,
                              color: "text.primary",
                            }}
                          >
                            {experience.title}
                          </Typography>

                          <Typography
                            sx={{
                              fontSize: 11,
                              color: "text.secondary",
                            }}
                          >
                            {experience.$id}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>

                    <TableCell sx={{ py: 1.8, px: 2 }}>
                      <Typography
                        sx={{
                          fontSize: 12.5,
                          color: "text.secondary",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {getCategoryName(experience.categoryId)}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ py: 1.8, px: 2 }}>
                      <Typography
                        sx={{
                          fontSize: 12.5,
                          color: "text.secondary",
                          maxWidth: 180,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {experience.location || "-"}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ py: 1.8, px: 2 }}>
                      <Typography
                        sx={{
                          fontSize: 12.5,
                          color: "text.secondary",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {formatDate(experience.startDate)}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ py: 1.8, px: 2 }}>
                      <Typography
                        sx={{
                          fontSize: 12.5,
                          fontWeight: 600,
                          color: "text.primary",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {formatPrice(experience.price)}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ py: 1.8, px: 2 }}>
                      <Select
                        size="small"
                        value={experience.status}
                        onChange={(event) =>
                          handleStatusChange(
                            experience,
                            event.target.value as ExperienceStatus,
                          )
                        }
                        sx={{
                          minWidth: 125,
                          height: 30,
                          borderRadius: 5,
                          fontSize: 11.5,
                          fontWeight: 700,
                          color: statusStyles.color,
                          bgcolor: statusStyles.bgcolor,
                          "& .MuiOutlinedInput-notchedOutline": {
                            borderColor: "transparent",
                          },
                          "&:hover .MuiOutlinedInput-notchedOutline": {
                            borderColor: "divider",
                          },
                          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                            borderColor: "primary.main",
                          },
                          "& .MuiSelect-select": {
                            py: 0.5,
                            px: 1.5,
                          },
                        }}
                      >
                        <MenuItem value="draft">Draft</MenuItem>
                        <MenuItem value="pending">Pending</MenuItem>
                        <MenuItem value="published">Published</MenuItem>
                        <MenuItem value="rejected">Rejected</MenuItem>
                        <MenuItem value="inactive">Inactive</MenuItem>
                      </Select>
                    </TableCell>

                    <TableCell sx={{ py: 1.8, px: 2 }}>
                      <Chip
                        label={experience.isFeatured ? "Featured" : "Standard"}
                        size="small"
                        variant="outlined"
                        sx={{
                          height: 30,
                          borderRadius: 5,
                          minWidth: 85,
                          fontSize: 11.5,
                          fontWeight: 600,
                          color: "text.secondary",
                          bgcolor: "action.hover",
                          borderColor: "divider",
                        }}
                      />
                    </TableCell>

                    <TableCell sx={{ py: 1.8, px: 2 }}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 0.5,
                        }}
                      >
                        <Tooltip title="View experience">
                          <IconButton
                            size="small"
                            onClick={() => onView(experience)}
                            sx={{
                              width: 33,
                              height: 33,
                              borderRadius: 1.5,
                              color: "text.secondary",
                              transition: "all 0.2s ease",
                              "&:hover": {
                                color: "info.main",
                                bgcolor: "action.hover",
                              },
                            }}
                          >
                            <Eye size={17} />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Edit experience">
                          <IconButton
                            size="small"
                            onClick={() => onEdit(experience)}
                            sx={{
                              width: 33,
                              height: 33,
                              borderRadius: 1.5,
                              color: "text.secondary",
                              transition: "all 0.2s ease",
                              "&:hover": {
                                color: "primary.main",
                                bgcolor: "action.hover",
                              },
                            }}
                          >
                            <Pencil size={17} />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Delete experience">
                          <IconButton
                            size="small"
                            onClick={() => handleDelete(experience)}
                            sx={{
                              width: 33,
                              height: 33,
                              borderRadius: 1.5,
                              color: "text.secondary",
                              transition: "all 0.2s ease",
                              "&:hover": {
                                color: "error.main",
                                bgcolor: "rgba(217,67,67,0.08)",
                              },
                            }}
                          >
                            <Trash2 size={17} />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                );
              })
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
            value={limit}
            onChange={(event) =>
              dispatch(setExperienceLimit(Number(event.target.value)))
            }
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
            of {total} experiences
          </Typography>
        </Box>

        <AdminPagination
          page={page}
          count={Math.max(1, Math.ceil(total / limit))}
          onChange={(nextPage) => dispatch(setExperiencePage(nextPage))}
        />
      </Box>
    </Paper>
  );
};

export default ExperienceTable;
