import { Box, LinearProgress, Paper, Typography } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";

import { experienceOverview } from "../../../services/json/organizer/dashboard";

const ExperienceOverview = () => {
  const theme = useTheme();

  const total = experienceOverview.reduce((sum, item) => sum + item.count, 0);

  const published =
    experienceOverview.find((item) => item.label === "Published")?.count ?? 0;

  const getStatusColor = (label: string) => {
    switch (label) {
      case "Published":
        return theme.palette.success.main;

      case "Pending Review":
        return theme.palette.warning.main;

      default:
        return theme.palette.text.secondary;
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        minWidth: 0,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        p: { xs: 2, sm: 2.5 },
        bgcolor: "background.paper",
      }}
    >
      {/* Header */}
      <Box>
        <Typography variant="h6" sx={{ fontWeight: 700, fontSize: "1rem" }}>
          Experience Overview
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Current status of your listings.
        </Typography>
      </Box>

      {/* Summary */}
      <Box
        sx={{
          mt: 3,
          mb: 3,
          p: 2,
          borderRadius: 2.5,
          bgcolor: alpha(theme.palette.primary.main, 0.045),
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              lineHeight: 1.2,
            }}
          >
            {total}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            Total Listings
          </Typography>
        </Box>

        <Box
          sx={{
            textAlign: "right",
            pl: 2,
            borderLeft: "1px solid",
            borderColor: "divider",
          }}
        >
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: "success.main",
              lineHeight: 1.2,
            }}
          >
            {published}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            Published
          </Typography>
        </Box>
      </Box>

      {/* Status Breakdown */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2.25 }}>
        {experienceOverview.map((item) => {
          const color = getStatusColor(item.label);
          const percentage = total > 0 ? (item.count / total) * 100 : 0;

          return (
            <Box key={item.label}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  mb: 1,
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    minWidth: 0,
                  }}
                >
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      flexShrink: 0,
                      bgcolor: color,
                    }}
                  />

                  <Typography variant="body2" color="text.secondary">
                    {item.label}
                  </Typography>
                </Box>

                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {item.count}
                  <Typography
                    component="span"
                    variant="caption"
                    color="text.secondary"
                    sx={{ ml: 0.75 }}
                  >
                    ({percentage.toFixed(0)}%)
                  </Typography>
                </Typography>
              </Box>

              <LinearProgress
                variant="determinate"
                value={percentage}
                sx={{
                  height: 6,
                  borderRadius: 5,
                  bgcolor: alpha(color, 0.12),
                  "& .MuiLinearProgress-bar": {
                    bgcolor: color,
                    borderRadius: 5,
                  },
                }}
              />
            </Box>
          );
        })}
      </Box>
    </Paper>
  );
};

export default ExperienceOverview;
