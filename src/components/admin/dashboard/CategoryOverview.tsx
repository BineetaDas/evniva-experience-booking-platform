
import { Box, Paper, Stack, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { BarChart } from "@mui/x-charts/BarChart";

import {
  Clapperboard,
  Music,
  Drama,
  Compass,
} from "lucide-react";

import { categoryOverview } from "../../../services/json/admin/dashboard";

const categoryIcons = {
  movies: Clapperboard,
  events: Music,
  plays: Drama,
  activities: Compass,
};

const CategoryOverview = () => {
  const theme = useTheme();

  const chartCategories = categoryOverview.map(
    (item) => item.title
  );

  const chartSeries = categoryOverview.map((item, index) => ({
    data: categoryOverview.map((_, categoryIndex) =>
      categoryIndex === index ? item.count : 0
    ),
    label: item.title,
    color: item.color,
  }));

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, sm: 2.5 },
        minWidth: 0,
        height: "100%",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        bgcolor: "background.paper",
      }}
    >
      {/* Header */}
      <Box sx={{ mb: 2 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 750,
            color: "text.primary",
          }}
        >
          Category Overview
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 0.5 }}
        >
          Your experience collection by category.
        </Typography>
      </Box>

      {/* Chart */}
      <Box
        sx={{
          width: "100%",
          minWidth: 0,
          overflow: "hidden",
        }}
      >
        <BarChart
          layout="horizontal"
          height={250}
          yAxis={[
            {
              scaleType: "band",
              data: chartCategories,
              width: 90,
            },
          ]}
          series={chartSeries}
          xAxis={[
            {
              min: 0,
              max:
                Math.max(
                  ...categoryOverview.map((item) => item.count),
                  1
                ) + 2,
              tickMinStep: 1,
            },
          ]}
          grid={{ vertical: true }}
          margin={{
            top: 10,
            right: 20,
            bottom: 25,
            left: 0,
          }}
          borderRadius={6}
          sx={{
            "& .MuiChartsAxis-tickLabel": {
              fill: theme.palette.text.secondary,
              fontSize: 12,
            },
            "& .MuiChartsAxis-line, & .MuiChartsAxis-tick": {
              stroke: theme.palette.divider,
            },
            "& .MuiChartsGrid-line": {
              stroke: theme.palette.divider,
              strokeDasharray: "3 3",
            },
          }}
        />
      </Box>

      {/* Category Legend */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        sx={{
          mt: 1.5,
          gap: 1.5,
          flexWrap: "wrap",
        }}
      >
        {categoryOverview.map((category) => {
          const Icon = categoryIcons[category.id];

          return (
            <Stack
              key={category.id}
              direction="row"
              spacing={0.7}
              sx={{
                alignItems: "center",
                minWidth: 0,
              }}
            >
              <Icon
                size={15}
                color={category.color}
              />

              <Typography
                variant="caption"
                color="text.secondary"
              >
                {category.title}:{" "}
                <Box
                  component="strong"
                  sx={{
                    color: "text.primary",
                    fontWeight: 750,
                  }}
                >
                  {category.count}
                </Box>
              </Typography>
            </Stack>
          );
        })}
      </Stack>
    </Paper>
  );
};

export default CategoryOverview;
