import { Box, Paper, TextField, MenuItem, InputAdornment } from "@mui/material";

import { Search, SlidersHorizontal } from "lucide-react";

import type { UserFiltersProps } from "../../../types/interfaces/admin/user.interface";

import { useAppDispatch } from "../../../hooks/useRedux";

import {
  setUsersSearch,
  setUsersStatus,
  setUsersAccountType,
  setUsersSort,
} from "../../../store/slice/admin/users.slice";

import type {
  UserAccountType,
  UserSortOption,
  UserStatus,
} from "../../../types/type/admin/user.type";

const UserFilters = ({
  search,
  status,
  accountType,
  sort,
}: UserFiltersProps) => {
  const dispatch = useAppDispatch();

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        bgcolor: "background.paper",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          mb: 2,
        }}
      >
        <SlidersHorizontal size={17} />

        <Box
          component="span"
          sx={{
            fontSize: 16,
            fontWeight: 700,
            fontFamily: '"DM Serif Display", serif',
          }}
        >
          Filters
        </Box>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "2fr 1fr 1fr 1fr",
          },
          gap: 2,
        }}
      >
        <TextField
          size="small"
          fullWidth
          placeholder="Search by name, email or phone"
          value={search}
          onChange={(event) => dispatch(setUsersSearch(event.target.value))}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search size={17} />
                </InputAdornment>
              ),
            },
          }}
        />

        <TextField
          select
          size="small"
          fullWidth
          value={accountType}
          onChange={(event) =>
            dispatch(setUsersAccountType(event.target.value as UserAccountType))
          }
        >
          <MenuItem value="all">All Accounts</MenuItem>
          <MenuItem value="user">Users</MenuItem>
          <MenuItem value="organizer">Organizers</MenuItem>
        </TextField>

        <TextField
          select
          size="small"
          fullWidth
          value={status}
          onChange={(event) =>
            dispatch(setUsersStatus(event.target.value as UserStatus | "all"))
          }
        >
          <MenuItem value="all">All Status</MenuItem>
          <MenuItem value="active">Active</MenuItem>
          <MenuItem value="inactive">Inactive</MenuItem>
        </TextField>

        <TextField
          select
          size="small"
          fullWidth
          value={sort}
          onChange={(event) =>
            dispatch(setUsersSort(event.target.value as UserSortOption))
          }
        >
          <MenuItem value="newest">Newest First</MenuItem>
          <MenuItem value="oldest">Oldest First</MenuItem>
        </TextField>
      </Box>
    </Paper>
  );
};

export default UserFilters;
