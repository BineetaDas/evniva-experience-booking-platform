
import { Chip } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";

import type { AdminStatusChipProps } from "../../../types/interfaces/admin/common.interface";

const AdminStatusChip = ({ status, color }: AdminStatusChipProps) => {
  const theme = useTheme();

  const colorMap: Record<string, string> = {
    success: theme.palette.success.main,
    error: theme.palette.error.main,
    warning: theme.palette.warning.main,
    info: theme.palette.info.main,
    primary: theme.palette.primary.main,
    secondary: theme.palette.secondary.main,
    default: theme.palette.text.secondary,
  };

  const chipColor = colorMap[color] || color;

  return (
    <Chip
      label={status}
      size="small"
      sx={{
        textTransform: "capitalize",
        fontWeight: 700,
        color: chipColor,
        bgcolor: alpha(chipColor, 0.1),
      }}
    />
  );
};

export default AdminStatusChip;
