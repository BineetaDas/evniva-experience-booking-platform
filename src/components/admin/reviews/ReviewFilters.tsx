import { Box, Paper, TextField, MenuItem, InputAdornment } from "@mui/material";

import { Search, SlidersHorizontal } from "lucide-react";

import type { ReviewFiltersProps } from "../../../types/interfaces/admin/review.interface";

const ReviewFilters = ({
  search,
  status,
  rating,
  sort,
}: ReviewFiltersProps) => {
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
          placeholder="Search by customer or experience"
          defaultValue={search}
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

        <TextField select size="small" fullWidth defaultValue={status}>
          <MenuItem value="all">All Status</MenuItem>
          <MenuItem value="published">Published</MenuItem>
          <MenuItem value="pending">Pending</MenuItem>
          <MenuItem value="hidden">Hidden</MenuItem>
        </TextField>

        <TextField select size="small" fullWidth defaultValue={rating}>
          <MenuItem value="all">All Ratings</MenuItem>
          <MenuItem value="5">5 Stars</MenuItem>
          <MenuItem value="4">4 Stars</MenuItem>
          <MenuItem value="3">3 Stars</MenuItem>
          <MenuItem value="2">2 Stars</MenuItem>
          <MenuItem value="1">1 Star</MenuItem>
        </TextField>

        <TextField select size="small" fullWidth defaultValue={sort}>
          <MenuItem value="newest">Newest First</MenuItem>
          <MenuItem value="oldest">Oldest First</MenuItem>
          <MenuItem value="highest-rating">Highest Rating</MenuItem>
          <MenuItem value="lowest-rating">Lowest Rating</MenuItem>
        </TextField>
      </Box>
    </Paper>
  );
};

export default ReviewFilters;
