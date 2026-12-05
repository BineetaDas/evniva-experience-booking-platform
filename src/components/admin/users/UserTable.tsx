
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
  Typography,
} from "@mui/material";

import { Trash2 } from "lucide-react";
import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import type {
  AppwriteUser,
  UserTableProps,
} from "../../../types/interfaces/admin/user.interface";

import AdminPagination from "../common/AdminPagination";

import {
  deleteUserThunk,
  getUsersThunk,
  setUsersLimit,
  setUsersPage,
  updateUserRoleThunk,
  updateUserStatusThunk,
} from "../../../store/slice/admin/users.slice";

const UserTable = ({ users }: UserTableProps) => {
  const dispatch = useAppDispatch();

  const {
    page,
    limit,
    total,
    search,
    status,
    accountType,
    sort,
  } = useAppSelector((state) => state.users);

  const refreshUsers = async () => {
    await dispatch(
      getUsersThunk({
        page,
        limit,
        search,
        status,
        accountType,
        sort,
      }),
    ).unwrap();
  };

  const handleRoleChange = async (
    userId: string,
    role: "user" | "organizer",
  ) => {
    try {
      await dispatch(
        updateUserRoleThunk({
          userId,
          role,
        }),
      ).unwrap();

      toast.success("User role updated successfully");

      await refreshUsers();
    } catch (error) {
      toast.error(
        typeof error === "string" ? error : "Failed to update user role",
      );
    }
  };

  const handleStatusChange = async (
    userId: string,
    isActive: boolean,
  ) => {
    try {
      await dispatch(
        updateUserStatusThunk({
          userId,
          isActive,
        }),
      ).unwrap();

      toast.success(
        isActive
          ? "User activated successfully"
          : "User deactivated successfully",
      );

      await refreshUsers();
    } catch (error) {
      toast.error(
        typeof error === "string" ? error : "Failed to update user status",
      );
    }
  };

  const handleDelete = async (userId: string) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this user?",
    );

    if (!isConfirmed) return;

    try {
      await dispatch(deleteUserThunk(userId)).unwrap();

      toast.success("User deleted successfully");
    } catch (error) {
      toast.error(
        typeof error === "string" ? error : "Failed to delete user",
      );
    }
  };

  const getUserInitials = (name: string) => {
    return (
      name
        .trim()
        .split(" ")
        .filter(Boolean)
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase() || "U"
    );
  };

  const formatJoinedDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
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
        <Table sx={{ minWidth: 1000 }}>
          <TableHead>
            <TableRow
              sx={{
                bgcolor: "rgba(6,39,42,0.035)",
              }}
            >
              {[
                "User",
                "Email",
                "Phone",
                "Joined Date",
                "Role",
                "Status",
                "Action",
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
            {users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7}>
                  <Typography
                    sx={{
                      py: 4,
                      textAlign: "center",
                      color: "text.secondary",
                    }}
                  >
                    No users found.
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              users.map((user: AppwriteUser) => (
                <TableRow
                  key={user.$id}
                  sx={{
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
                      }}
                    >
                      <Avatar
                        src={user.profileImage ?? undefined}
                        sx={{
                          width: 36,
                          height: 36,
                          bgcolor: "primary.main",
                          fontSize: 13,
                          fontWeight: 700,
                        }}
                      >
                        {getUserInitials(user.name)}
                      </Avatar>

                      <Box>
                        <Typography
                          sx={{
                            fontSize: 13,
                            fontWeight: 700,
                            color: "text.primary",
                          }}
                        >
                          {user.name}
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: 11,
                            color: "text.secondary",
                          }}
                        >
                          {user.$id}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>

                  <TableCell sx={{ py: 1.8, px: 2 }}>
                    <Typography sx={{ fontSize: 12.5 }}>
                      {user.email}
                    </Typography>
                  </TableCell>

                  <TableCell sx={{ py: 1.8, px: 2 }}>
                    <Typography sx={{ fontSize: 12.5 }}>
                      {user.phone || "-"}
                    </Typography>
                  </TableCell>

                  <TableCell sx={{ py: 1.8, px: 2 }}>
                    <Typography sx={{ fontSize: 12.5 }}>
                      {formatJoinedDate(user.$createdAt)}
                    </Typography>
                  </TableCell>

                  <TableCell sx={{ py: 1.8, px: 2 }}>
                    <Select
                      size="small"
                      value={user.role}
                      disabled={user.role === "admin"}
                      onChange={(event) =>
                        handleRoleChange(
                          user.$id,
                          event.target.value as "user" | "organizer",
                        )
                      }
                      sx={{
                        minWidth: 115,
                        height: 34,
                      }}
                    >
                      <MenuItem value="user">User</MenuItem>
                      <MenuItem value="organizer">Organizer</MenuItem>
                    </Select>
                  </TableCell>

                  <TableCell sx={{ py: 1.8, px: 2 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      <Switch
                        size="small"
                        checked={user.isActive !== false}
                        onChange={(event) =>
                          handleStatusChange(
                            user.$id,
                            event.target.checked,
                          )
                        }
                      />

                      <Typography
                        sx={{
                          fontSize: 12,
                          fontWeight: 600,
                          color:
                            user.isActive !== false
                              ? "success.main"
                              : "text.secondary",
                        }}
                      >
                        {user.isActive !== false ? "Active" : "Inactive"}
                      </Typography>
                    </Box>
                  </TableCell>

                  <TableCell sx={{ py: 1.8, px: 2 }}>
                    <IconButton
                      size="small"
                      onClick={() => handleDelete(user.$id)}
                      sx={{
                        width: 33,
                        height: 33,
                        borderRadius: 1.5,
                        color: "text.secondary",
                        "&:hover": {
                          color: "error.main",
                          bgcolor: "rgba(217,67,67,0.08)",
                        },
                      }}
                    >
                      <Trash2 size={17} />
                    </IconButton>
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
              dispatch(setUsersLimit(Number(event.target.value)))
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
            of {total} users
          </Typography>
        </Box>

        <AdminPagination
          page={page}
          count={Math.max(1, Math.ceil(total / limit))}
          onChange={(nextPage) => dispatch(setUsersPage(nextPage))}
        />
      </Box>
    </Paper>
  );
};

export default UserTable;
