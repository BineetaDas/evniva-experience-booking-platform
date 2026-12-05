import { useEffect } from "react";

import { Box, CircularProgress, Stack, Typography } from "@mui/material";

import AdminPageHeader from "../../../components/admin/common/AdminPageHeader";
import UserStats from "../../../components/admin/users/UserStats";
import UserFilters from "../../../components/admin/users/UserFilters";
import UserTable from "../../../components/admin/users/UserTable";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  getUsersThunk,
  getUserStatsThunk,
} from "../../../store/slice/admin/users.slice";

const Users = () => {
  const dispatch = useAppDispatch();

  const {
    users,
    stats,
    isLoading,
    isError,
    page,
    limit,
    search,
    status,
    accountType,
    sort,
  } = useAppSelector((state) => state.users);

  useEffect(() => {
    dispatch(
      getUsersThunk({
        page,
        limit,
        search,
        status,
        accountType,
        sort,
      }),
    );
  }, [dispatch, page, limit, search, status, accountType, sort]);

  useEffect(() => {
    dispatch(getUserStatsThunk());
  }, [dispatch]);

  return (
    <Box
      sx={{
        width: "100%",
        p: { xs: 2, md: 3 },
      }}
    >
      <Stack spacing={3}>
        <AdminPageHeader
          title="Users"
          subtitle="Manage and monitor your registered users"
        />

        <UserStats total={stats.totalUsers} stats={stats} />

        <UserFilters
          search={search}
          status={status}
          accountType={accountType}
          sort={sort}
        />

        {isError && <Typography color="error">{isError}</Typography>}

        <Box sx={{ width: "100%" }}>
          {isLoading && users.length === 0 ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
              <CircularProgress size={32} sx={{ color: "#ff5a36" }} />
            </Box>
          ) : (
            <UserTable users={users} />
          )}
        </Box>
      </Stack>
    </Box>
  );
};

export default Users;
