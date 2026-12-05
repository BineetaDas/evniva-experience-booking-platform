import { Box, Pagination, Typography } from "@mui/material";

import type { AdminPaginationProps } from "../../../types/interfaces/admin/common.interface";

const AdminPagination = ({ page, count, onChange }: AdminPaginationProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 2,
        px: 2.5,
        py: 2,
        borderTop: "1px solid",
        borderColor: "divider",
      }}
    >
      <Typography
        sx={{
          fontSize: 12,
          color: "text.secondary",
        }}
      >
        Page {page} of {count || 1}
      </Typography>

      <Pagination
        count={count}
        page={page}
        onChange={(_, value) => onChange(value)}
        size="small"
        shape="rounded"
        siblingCount={0}
        boundaryCount={1}
      />
    </Box>
  );
};

export default AdminPagination;
