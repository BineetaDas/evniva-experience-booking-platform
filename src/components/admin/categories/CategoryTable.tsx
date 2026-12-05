import {
  Avatar,
  Box,
  IconButton,
  MenuItem,
  Paper,
  Select,
  Switch,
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

import type { CategoryTableProps } from "../../../types/interfaces/admin/category.interface";

import AdminPagination from "../common/AdminPagination";

import {
  setCategoryPage,
  setCategoryLimit,
  deleteCategoryThunk,
  updateCategoryStatusThunk,
} from "../../../store/slice/admin/category.slice";

const CategoryTable = ({ categories, onView, onEdit }: CategoryTableProps) => {
  const dispatch = useAppDispatch();

  const { page, limit, total } = useAppSelector((state) => state.category);

  const handleStatusChange = async (category: (typeof categories)[number]) => {
    try {
      await dispatch(updateCategoryStatusThunk(category)).unwrap();

      toast.success(
        category.isActive
          ? "Category deactivated successfully"
          : "Category activated successfully",
      );
    } catch (error) {
      toast.error(
        typeof error === "string" ? error : "Failed to update category status",
      );
    }
  };

  const handleDelete = async (category: (typeof categories)[number]) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this category?",
    );

    if (!isConfirmed) return;

    try {
      await dispatch(
        deleteCategoryThunk({
          categoryId: category.$id,
          imageId: category.image,
        }),
      ).unwrap();

      toast.success("Category deleted successfully");
    } catch (error) {
      toast.error(
        typeof error === "string" ? error : "Failed to delete category",
      );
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
        <Table sx={{ minWidth: 800 }}>
          <TableHead>
            <TableRow
              sx={{
                bgcolor: "rgba(6,39,42,0.035)",
              }}
            >
              {[
                "Category",
                "Description",
                "Experiences",
                "Status",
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
            {categories.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5}>
                  <Box sx={{ py: 6, textAlign: "center" }}>
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: 14,
                        color: "text.secondary",
                      }}
                    >
                      No categories found.
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: 12,
                        color: "text.secondary",
                        mt: 0.5,
                      }}
                    >
                      Categories will appear here once available.
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : (
              categories.map((category) => (
                <TableRow
                  key={category.$id}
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
                        minWidth: 180,
                      }}
                    >
                      <Avatar
                        src={category.imageUrl || undefined}
                        alt={category.name}
                        variant="rounded"
                        sx={{
                          width: 36,
                          height: 36,
                          borderRadius: 1.5,
                          bgcolor: "background.default",
                          border: "1px solid",
                          borderColor: "divider",
                        }}
                      >
                        {category.name.charAt(0).toUpperCase()}
                      </Avatar>

                      <Box sx={{ minWidth: 0 }}>
                        <Typography
                          sx={{
                            fontSize: 13,
                            fontWeight: 700,
                            color: "text.primary",
                          }}
                        >
                          {category.name}
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: 11,
                            color: "text.secondary",
                          }}
                        >
                          {category.$id}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>

                  <TableCell sx={{ py: 1.8, px: 2 }}>
                    <Typography
                      sx={{
                        fontSize: 12.5,
                        color: "text.secondary",
                        maxWidth: 260,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {category.description || "-"}
                    </Typography>
                  </TableCell>

                  <TableCell align="center" sx={{ py: 1.8, px: 2 }}>
                    <Typography
                      sx={{
                        fontSize: 12.5,
                        fontWeight: 600,
                        color: "text.primary",
                      }}
                    >
                      {category.experienceCount}
                    </Typography>
                  </TableCell>

                  <TableCell sx={{ py: 1.8, px: 2 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        minWidth: 120,
                      }}
                    >
                      <Switch
                        size="small"
                        checked={category.isActive}
                        onChange={() => handleStatusChange(category)}
                        sx={{
                          "& .MuiSwitch-switchBase.Mui-checked": {
                            color: "#06272A",
                          },
                          "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track":
                            {
                              backgroundColor: "#16494B",
                            },
                        }}
                      />

                      <Typography
                        sx={{
                          fontSize: 12,
                          fontWeight: 600,
                          whiteSpace: "nowrap",
                          color: category.isActive
                            ? "success.main"
                            : "text.secondary",
                        }}
                      >
                        {category.isActive ? "Active" : "Inactive"}
                      </Typography>
                    </Box>
                  </TableCell>

                  <TableCell sx={{ py: 1.8, px: 2 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 0.5,
                      }}
                    >
                      <Tooltip title="View category">
                        <IconButton
                          size="small"
                          onClick={() => onView(category)}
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

                      <Tooltip title="Edit category">
                        <IconButton
                          size="small"
                          onClick={() => onEdit(category)}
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

                      <Tooltip title="Delete category">
                        <IconButton
                          size="small"
                          onClick={() => handleDelete(category)}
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
              ))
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
              dispatch(setCategoryLimit(Number(event.target.value)))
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
            of {total} categories
          </Typography>
        </Box>

        <AdminPagination
          page={page}
          count={Math.max(1, Math.ceil(total / limit))}
          onChange={(nextPage) => dispatch(setCategoryPage(nextPage))}
        />
      </Box>
    </Paper>
  );
};

export default CategoryTable;
