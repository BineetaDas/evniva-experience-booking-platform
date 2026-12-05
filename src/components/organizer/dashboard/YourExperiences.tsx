import { Box, Paper, Divider, Typography, Chip } from "@mui/material";

import { alpha, useTheme } from "@mui/material/styles";
import { Ticket } from "lucide-react";

import { organizerExperiences } from "../../../services/json/organizer/dashboard";

const YourExperiences = () => {
  const theme = useTheme();

  const getStatusColor = (status: string) => {
    if (status === "Published") return theme.palette.success.main;
    if (status === "Pending") return theme.palette.warning.main;
    return theme.palette.text.secondary;
  };

  return (
    <Paper
      elevation={0}
      sx={{
        minWidth: 0,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        overflow: "hidden",
        bgcolor: "background.paper",
      }}
    >
      {/* Section Header */}
      <Box sx={{ p: { xs: 1.75, sm: 2 } }}>
        <Typography variant="h6" sx={{ fontWeight: 600, fontSize: "1rem" }}>
          Your Experiences
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          A quick look at the experiences you manage.
        </Typography>
      </Box>

      {/* Cards */}
      <Box
        sx={{
          p: { xs: 1.75, sm: 2 },
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            lg: "repeat(3, minmax(0, 1fr))",
          },
          gap: 1.75,
        }}
      >
        {organizerExperiences.map((experience) => {
          const statusColor = getStatusColor(experience.status);

          return (
            <Box
              key={experience.id}
              sx={{
                minWidth: 0,
                p: 2,
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 2.5,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 2,
                bgcolor: "background.paper",
                transition: "border-color 0.2s ease, transform 0.2s ease",
                "&:hover": {
                  borderColor: alpha(theme.palette.primary.main, 0.45),
                  transform: { sm: "translateY(-2px)" },
                },
              }}
            >
              {/* Top */}
              <Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      color: "text.secondary",
                      fontWeight: 600,
                    }}
                  >
                    {experience.id}
                  </Typography>

                  <Chip
                    label={experience.status}
                    size="small"
                    sx={{
                      height: 24,
                      color: statusColor,
                      bgcolor: alpha(statusColor, 0.09),
                      fontWeight: 600,
                      fontSize: "0.72rem",
                      borderRadius: 1.5,
                    }}
                  />
                </Box>

                {/* Name */}
                <Typography
                  variant="subtitle1"
                  sx={{
                    mt: 1.5,
                    fontWeight: 700,
                    lineHeight: 1.45,
                    minHeight: 42,
                    color: "text.primary",
                  }}
                >
                  {experience.name}
                </Typography>

                {/* Category */}
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5 }}
                >
                  {experience.category}
                </Typography>
              </Box>

              {/* Booking Information */}
              <Box>
                <Divider sx={{ mb: 1.5 }} />

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1.5,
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
                        width: 36,
                        height: 36,
                        flexShrink: 0,
                        display: "grid",
                        placeItems: "center",
                        borderRadius: 2,
                        bgcolor: alpha(theme.palette.primary.main, 0.07),
                        color: "primary.main",
                      }}
                    >
                      <Ticket size={18} strokeWidth={1.8} />
                    </Box>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ fontWeight: 500 }}
                    >
                      Total bookings
                    </Typography>
                  </Box>

                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: "primary.main",
                      flexShrink: 0,
                    }}
                  >
                    {experience.bookings}
                  </Typography>
                </Box>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Paper>
  );
};

export default YourExperiences;
