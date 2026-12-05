import { Box, Paper, TextField, MenuItem, InputAdornment } from "@mui/material";

import { Search, SlidersHorizontal } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  setCategorySearch,
  setCategoryStatus,
} from "../../../store/slice/admin/category.slice";

import type { CategoryFilterStatus } from "../../../types/type/admin/category.type";

const CategoryFilters = () => {
  const dispatch = useAppDispatch();

  const { search, status } = useAppSelector((state) => state.category);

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
            sm: "2fr 1fr",
          },
          gap: 2,
        }}
      >
        <TextField
          size="small"
          fullWidth
          placeholder="Search categories..."
          value={search}
          onChange={(event) => dispatch(setCategorySearch(event.target.value))}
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
          value={status}
          onChange={(event) =>
            dispatch(
              setCategoryStatus(event.target.value as CategoryFilterStatus),
            )
          }
        >
          <MenuItem value="all">All Status</MenuItem>
          <MenuItem value="active">Active</MenuItem>
          <MenuItem value="inactive">Inactive</MenuItem>
        </TextField>
      </Box>
    </Paper>
  );
};

export default CategoryFilters;
