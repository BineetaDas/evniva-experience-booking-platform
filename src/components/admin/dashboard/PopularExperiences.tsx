import { Avatar, Box, Card, CardContent, Typography } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";

import { popularExperiences } from "../../../services/json/admin/dashboard";

const PopularExperiences = () => {
  const theme = useTheme();

  return (
    <Card
      elevation={0}
      sx={{
        minWidth: 0,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        bgcolor: "background.paper",
      }}
    >
      <CardContent
        sx={{
          p: { xs: 2, sm: 2.5 },
          "&:last-child": { pb: { xs: 2, sm: 2.5 } },
        }}
      >
        <Box sx={{ mb: 2.5 }}>
          <Typography variant="h6" sx={{ fontWeight: 750 }}>
            Popular Experiences
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Explore experiences featured on the platform.
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              sm: "repeat(2, minmax(0, 1fr))",
              xl: "repeat(4, minmax(0, 1fr))",
            },
            gap: 1.5,
          }}
        >
          {popularExperiences.map((experience) => (
            <Box
              key={experience.id}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                p: 1.5,
                minWidth: 0,
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 2.5,
                transition:
                  "border-color 0.2s ease, background-color 0.2s ease",
                "&:hover": {
                  borderColor: "primary.light",
                  bgcolor: "action.hover",
                },
              }}
            >
              <Avatar
                variant="rounded"
                src={experience.image || undefined}
                alt={experience.title}
                sx={{
                  width: 54,
                  height: 58,
                  flexShrink: 0,
                  borderRadius: 2,
                  bgcolor: alpha(theme.palette.primary.light, 0.12),
                  color: "primary.main",
                  fontWeight: 800,
                }}
              >
                {experience.title.charAt(0)}
              </Avatar>

              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 750,
                    color: "text.primary",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                  title={experience.title}
                >
                  {experience.title}
                </Typography>

                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ display: "block", mt: 0.4 }}
                >
                  {experience.category}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export default PopularExperiences;
