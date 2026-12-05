import { alpha, useTheme } from "@mui/material/styles";

import { Box, Card, CardContent, Typography } from "@mui/material";

import { Users, UserCheck, UserX, UserPlus, ArrowUpRight } from "lucide-react";

import type { UserStatsProps } from "../../../types/interfaces/admin/user.interface";

const UserStats = ({ total, stats }: UserStatsProps) => {
  const theme = useTheme();

  const totalUsers = total;
  const activeUsers = stats.activeUsers;
  const inactiveUsers = stats.inactiveUsers;
  const newUsers = stats.newUsers;

  const userStats = [
    {
      label: "Total Users",
      value: totalUsers,
      icon: Users,
      color: theme.palette.primary.main,
    },
    {
      label: "Active Users",
      value: activeUsers,
      icon: UserCheck,
      color: theme.palette.success.main,
    },
    {
      label: "Inactive Users",
      value: inactiveUsers,
      icon: UserX,
      color: theme.palette.error.main,
    },
    {
      label: "New Users",
      value: newUsers,
      icon: UserPlus,
      color: theme.palette.secondary.main,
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
      {userStats.map((stat) => {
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

export default UserStats;
