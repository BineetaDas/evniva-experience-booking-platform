import { Box, Button, Typography } from "@mui/material";

import type { AdminPageHeaderProps } from "../../../types/interfaces/admin/common.interface";

const AdminPageHeader = ({
  title,
  subtitle,
  actionLabel,
  actionIcon,
  onAction,
}: AdminPageHeaderProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: { xs: "flex-start", sm: "center" },
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 2,
        mb: 3,
      }}
    >
      <Box>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 600,
            fontSize: { xs: 26, sm: 30, md: 34 },
            lineHeight: 1.2,
            color: "text.primary",
            mb: 0.5,
          }}
        >
          {title}
        </Typography>

        <Typography
          sx={{
            fontSize: 13,
            color: "#7C8988",
          }}
        >
          {subtitle}
        </Typography>
      </Box>

      {actionLabel && (
        <Button
          variant="contained"
          startIcon={actionIcon}
          onClick={onAction}
          sx={{
            bgcolor: "#06272A",
            color: "#fff",
            fontWeight: 600,
            px: 2.5,
            py: 1.1,
            "&:hover": {
              bgcolor: "#16494B",
            },
          }}
        >
          {actionLabel}
        </Button>
      )}
    </Box>
  );
};

export default AdminPageHeader;
