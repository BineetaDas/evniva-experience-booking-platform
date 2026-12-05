
import type { ReactNode } from "react";

import {
  Box,
  Paper,
  Dialog,
  DialogContent,
  Divider,
  IconButton,
  Typography,
  Chip,
  Button,
} from "@mui/material";

import {
  X,
  Layers3,
  ImagePlus,
  CalendarDays,
  Clock3,
  FileText,
  CheckCircle2,
  Hash,
} from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import { closeViewCategory } from "../../../store/slice/admin/category.slice";

import { getCategoryImageUrlfns } from "../../../services/helper/api-functions/category.function";

const formatDate = (date?: string | null) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const sectionCardSx = {
  p: { xs: 1.75, sm: 2 },
  border: "1px solid",
  borderColor: "divider",
  borderRadius: 2,
  bgcolor: "background.paper",
};

const sectionTitleSx = {
  fontSize: 13.5,
  fontWeight: 700,
  color: "text.primary",
};

const sectionIconSx = {
  width: 30,
  height: 30,
  borderRadius: 1.5,
  bgcolor: "action.hover",
  color: "primary.main",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
};

interface DetailItemProps {
  icon: ReactNode;
  label: string;
  value: string;
}

const DetailItem = ({ icon, label, value }: DetailItemProps) => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      gap: 1.25,
      minWidth: 0,
    }}
  >
    <Box
      sx={{
        width: 34,
        height: 34,
        borderRadius: 1.5,
        bgcolor: "action.hover",
        color: "primary.main",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {icon}
    </Box>

    <Box sx={{ minWidth: 0 }}>
      <Typography
        sx={{
          fontSize: 10.5,
          color: "text.secondary",
          mb: 0.35,
          letterSpacing: 0.2,
        }}
      >
        {label}
      </Typography>

      <Typography
        sx={{
          fontSize: 12.5,
          fontWeight: 600,
          color: "text.primary",
          lineHeight: 1.5,
          overflowWrap: "anywhere",
        }}
      >
        {value}
      </Typography>
    </Box>
  </Box>
);

const ViewCategory = () => {
  const dispatch = useAppDispatch();

  const { viewOpen, viewCategory } = useAppSelector(
    (state) => state.category,
  );

  const handleClose = () => {
    dispatch(closeViewCategory());
  };

  if (!viewCategory) return null;

  const imageUrl = viewCategory.image
    ? getCategoryImageUrlfns(viewCategory.image)
    : null;

  const statusStyles = viewCategory.isActive
    ? {
        color: "success.dark",
        bgcolor: "success.light",
      }
    : {
        color: "text.secondary",
        bgcolor: "action.hover",
      };

  return (
    <Dialog
      open={viewOpen}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      scroll="paper"
      slotProps={{
        paper: {
          sx: {
            borderRadius: 2.5,
            bgcolor: "background.paper",
            overflow: "hidden",
            maxHeight: "88vh",
            border: "1px solid",
            borderColor: "divider",
            boxShadow: 6,
          },
        },
      }}
    >
      <Paper
        elevation={0}
        sx={{
          bgcolor: "background.paper",
          display: "flex",
          flexDirection: "column",
          maxHeight: "88vh",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <Box
          sx={{
            px: { xs: 2, sm: 3 },
            py: 1.75,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
            <Box
              sx={{
                ...sectionIconSx,
                width: 38,
                height: 38,
              }}
            >
              <Layers3 size={19} strokeWidth={1.8} />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontFamily: '"DM Serif Display", serif',
                  fontSize: { xs: 20, sm: 23 },
                  fontWeight: 400,
                  color: "text.primary",
                  lineHeight: 1.2,
                }}
              >
                Category Details
              </Typography>

              <Typography
                sx={{
                  fontSize: 11.5,
                  color: "text.secondary",
                  mt: 0.6,
                }}
              >
                Category overview and information
              </Typography>
            </Box>
          </Box>

          <IconButton
            onClick={handleClose}
            aria-label="Close category details"
            size="small"
            sx={{
              width: 34,
              height: 34,
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 1.5,
              color: "text.secondary",
              "&:hover": {
                bgcolor: "action.hover",
                color: "primary.main",
              },
            }}
          >
            <X size={17} strokeWidth={1.8} />
          </IconButton>
        </Box>

        <Divider />

        <DialogContent
          sx={{
            px: { xs: 2, sm: 3 },
            py: 2,
            overflowY: "auto",
            overflowX: "hidden",
            "&::-webkit-scrollbar": {
              width: "4px",
            },
            "&::-webkit-scrollbar-track": {
              background: "transparent",
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "rgba(6,39,42,0.2)",
              borderRadius: "10px",
            },
            "&::-webkit-scrollbar-thumb:hover": {
              backgroundColor: "rgba(6,39,42,0.4)",
            },
            scrollbarWidth: "thin",
            scrollbarColor: "rgba(6,39,42,0.2) transparent",
          }}
        >
          {/* Cover Image and Category Name */}
          <Box
            sx={{
              position: "relative",
              mb: 2,
              borderRadius: 2,
              overflow: "hidden",
              bgcolor: "action.hover",
              height: { xs: 155, sm: 190 },
            }}
          >
            {imageUrl ? (
              <Box
                component="img"
                src={imageUrl}
                alt={viewCategory.name}
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            ) : (
              <Box
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 0.75,
                  color: "text.secondary",
                }}
              >
                <ImagePlus size={28} strokeWidth={1.7} />

                <Typography sx={{ fontSize: 11 }}>
                  No cover image uploaded
                </Typography>
              </Box>
            )}

            <Box
              sx={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.65), transparent 70%)",
              }}
            />

            <Chip
              label={viewCategory.isActive ? "Active" : "Inactive"}
              size="small"
              sx={{
                position: "absolute",
                top: 12,
                right: 12,
                height: 25,
                px: 0.5,
                borderRadius: 5,
                fontSize: 11,
                fontWeight: 700,
                color: statusStyles.color,
                bgcolor: statusStyles.bgcolor,
                "& .MuiChip-label": {
                  px: 1.25,
                },
              }}
            />

            <Box
              sx={{
                position: "absolute",
                bottom: 13,
                left: { xs: 14, sm: 18 },
                right: 14,
              }}
            >
              <Typography
                sx={{
                  fontFamily: '"DM Serif Display", serif',
                  color: "#fff",
                  fontSize: { xs: 22, sm: 25 },
                  fontWeight: 400,
                  lineHeight: 1.3,
                  overflowWrap: "anywhere",
                }}
              >
                {viewCategory.name}
              </Typography>

              <Typography
                sx={{
                  fontSize: 10.5,
                  color: "rgba(255,255,255,0.8)",
                  mt: 0.4,
                }}
              >
                Experience Category
              </Typography>
            </Box>
          </Box>

          {/* Quick Information */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(2, minmax(0, 1fr))",
                sm: "repeat(3, minmax(0, 1fr))",
              },
              gap: 1.25,
              mb: 2,
            }}
          >
            {[
              {
                icon: <CheckCircle2 size={16} strokeWidth={1.8} />,
                label: "Status",
                value: viewCategory.isActive ? "Active" : "Inactive",
              },
              {
                icon: <CalendarDays size={16} strokeWidth={1.8} />,
                label: "Created On",
                value: formatDate(viewCategory.$createdAt),
              },
              {
                icon: <Clock3 size={16} strokeWidth={1.8} />,
                label: "Last Updated",
                value: formatDate(viewCategory.$updatedAt),
              },
            ].map((item) => (
              <Paper
                key={item.label}
                elevation={0}
                sx={{
                  p: 1.5,
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 1.75,
                  bgcolor: "background.default",
                  minWidth: 0,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.9,
                    mb: 1,
                  }}
                >
                  <Box
                    sx={{
                      width: 28,
                      height: 28,
                      borderRadius: 1.25,
                      bgcolor: "action.hover",
                      color: "primary.main",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </Box>

                  <Typography
                    sx={{
                      fontSize: 10.5,
                      color: "text.secondary",
                      fontWeight: 500,
                    }}
                  >
                    {item.label}
                  </Typography>
                </Box>

                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "text.primary",
                    overflowWrap: "anywhere",
                  }}
                >
                  {item.value}
                </Typography>
              </Paper>
            ))}
          </Box>

          {/* Description */}
          <Paper
            elevation={0}
            sx={{
              ...sectionCardSx,
              mb: 2,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                mb: 1.5,
              }}
            >
              <Box sx={sectionIconSx}>
                <FileText size={16} strokeWidth={1.8} />
              </Box>

              <Typography sx={sectionTitleSx}>
                About this Category
              </Typography>
            </Box>

            <Typography
              sx={{
                fontSize: 12.5,
                color: "text.secondary",
                lineHeight: 1.7,
                whiteSpace: "pre-wrap",
                overflowWrap: "anywhere",
              }}
            >
              {viewCategory.description || "No description available."}
            </Typography>
          </Paper>

          {/* Record Information */}
          <Paper elevation={0} sx={sectionCardSx}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                mb: 2,
              }}
            >
              <Box sx={sectionIconSx}>
                <Hash size={16} strokeWidth={1.8} />
              </Box>

              <Typography sx={sectionTitleSx}>
                Record Information
              </Typography>
            </Box>

            <DetailItem
              icon={<Hash size={16} strokeWidth={1.8} />}
              label="Category ID"
              value={viewCategory.$id}
            />
          </Paper>
        </DialogContent>

        <Divider />

        {/* Footer */}
        <Box
          sx={{
            px: { xs: 2, sm: 3 },
            py: 1.5,
            bgcolor: "background.default",
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <Button
            onClick={handleClose}
            variant="contained"
            size="small"
            sx={{
              px: 2.5,
              py: 0.8,
              borderRadius: 1.5,
              textTransform: "none",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            Close
          </Button>
        </Box>
      </Paper>
    </Dialog>
  );
};

export default ViewCategory;
