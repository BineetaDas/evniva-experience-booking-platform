import { alpha, useTheme } from "@mui/material/styles";

import { Box, Card, CardContent, Typography } from "@mui/material";

import {
  MessageSquareText,
  Star,
  StarHalf,
  Clock3,
  ArrowUpRight,
} from "lucide-react";

import type { ReviewStatsProps } from "../../../types/interfaces/admin/review.interface";

const ReviewStats = ({ reviews }: ReviewStatsProps) => {
  const theme = useTheme();

  const totalReviews = reviews.length;

  const averageRating =
    totalReviews > 0
      ? (
          reviews.reduce((total, item) => total + item.rating, 0) / totalReviews
        ).toFixed(1)
      : "0.0";

  const fiveStarReviews = reviews.filter((item) => item.rating === 5).length;

  const pendingReviews = reviews.filter(
    (item) => item.status === "pending",
  ).length;

  const stats = [
    {
      label: "Total Reviews",
      value: totalReviews,
      icon: MessageSquareText,
      color: theme.palette.primary.main,
    },
    {
      label: "Average Rating",
      value: averageRating,
      icon: Star,
      color: theme.palette.warning.main,
    },
    {
      label: "5 Star Reviews",
      value: fiveStarReviews,
      icon: StarHalf,
      color: theme.palette.success.main,
    },
    {
      label: "Pending Reviews",
      value: pendingReviews,
      icon: Clock3,
      color: theme.palette.info.main,
    },
  ];

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(4, minmax(0, 1fr))",
        },
        gap: { xs: 1.5, sm: 2 },
        width: "100%",
      }}
    >
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <Box key={stat.label} sx={{ minWidth: 0 }}>
            <Card
              elevation={0}
              sx={{
                minWidth: 0,
                minHeight: { xs: 165, sm: 200 },
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: 3,
                bgcolor: "background.paper",
                transition: "all 0.2s ease",

                "&:hover": {
                  borderColor: stat.color,
                  transform: "translateY(-2px)",
                },
              }}
            >
              <CardContent
                sx={{
                  minHeight: { xs: 165, sm: 200 },
                  boxSizing: "border-box",
                  p: { xs: 2, sm: 2.5 },

                  "&:last-child": {
                    pb: { xs: 2, sm: 2.5 },
                  },

                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                {/* Icon Row */}
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Box
                    sx={{
                      width: { xs: 40, sm: 52 },
                      height: { xs: 40, sm: 52 },
                      borderRadius: "50%",
                      display: "grid",
                      placeItems: "center",
                      bgcolor: alpha(stat.color, 0.1),
                      color: stat.color,
                    }}
                  >
                    <Icon size={21} />
                  </Box>

                  <ArrowUpRight
                    size={18}
                    color={theme.palette.text.secondary}
                  />
                </Box>

                {/* Stats Information */}
                <Box>
                  <Typography
                    sx={{
                      fontFamily: '"DM Serif Display", serif',
                      fontSize: { xs: 30, sm: 36 },
                      fontWeight: 400,
                      lineHeight: 1.15,
                      color: "text.primary",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {stat.value}
                  </Typography>

                  <Typography
                    sx={{
                      mt: 1,
                      fontSize: { xs: 11, sm: 15 },
                      fontWeight: 500,
                      lineHeight: 1.5,
                      color: "text.secondary",
                    }}
                  >
                    {stat.label}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Box>
        );
      })}
    </Box>
  );
};

export default ReviewStats;
