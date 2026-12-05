import {
  Avatar,
  Box,
  Chip,
  Dialog,
  DialogContent,
  Divider,
  IconButton,
  Typography,
} from "@mui/material";

import {
  CalendarDays,
  Mail,
  MessageSquareText,
  Star,
  X,
} from "lucide-react";

import type { ReviewDetailsDialogProps } from "../../../types/interfaces/admin/review.interface";

const ReviewDetailsDialog = ({
  open,
  review,
  onClose,
}: ReviewDetailsDialogProps) => {
  if (!review) return null;

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const formattedDate = new Date(
    `${review.reviewDate}T00:00:00`
  ).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const statusStyle = {
    published: {
      color: "success.main",
      bgcolor: "rgba(33,134,91,0.10)",
    },
    pending: {
      color: "warning.main",
      bgcolor: "rgba(217,149,37,0.12)",
    },
    hidden: {
      color: "text.secondary",
      bgcolor: "rgba(124,137,136,0.12)",
    },
  }[review.status];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: 3,
          bgcolor: "background.paper",
          backgroundImage: "none",
          m: 2,
        },
      }}
    >
      <DialogContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: 19,
                fontWeight: 800,
                color: "text.primary",
              }}
            >
              Review Details
            </Typography>

            <Typography
              sx={{
                mt: 0.5,
                fontSize: 12,
                color: "text.secondary",
              }}
            >
              Review ID: {review._id}
            </Typography>
          </Box>

          <IconButton
            onClick={onClose}
            sx={{
              width: 34,
              height: 34,
              bgcolor: "action.hover",
              color: "text.secondary",
              borderRadius: 2,
            }}
          >
            <X size={18} />
          </IconButton>
        </Box>

        <Divider sx={{ mb: 3 }} />

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <Avatar
            sx={{
              width: 48,
              height: 48,
              bgcolor: "rgba(6,39,42,0.09)",
              color: "primary.main",
              fontSize: 15,
              fontWeight: 800,
            }}
          >
            {getInitials(review.userName)}
          </Avatar>

          <Box sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                fontSize: 14,
                fontWeight: 800,
                color: "text.primary",
              }}
            >
              {review.userName}
            </Typography>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.6,
                mt: 0.5,
              }}
            >
              <Mail size={13} color="#7C8988" />

              <Typography
                sx={{
                  fontSize: 11.5,
                  color: "text.secondary",
                  wordBreak: "break-word",
                }}
              >
                {review.userEmail}
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            mt: 3,
            p: 2,
            borderRadius: 2.5,
            bgcolor: "rgba(6,39,42,0.035)",
          }}
        >
          <Typography
            sx={{
              fontSize: 11,
              fontWeight: 700,
              color: "text.secondary",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            Experience
          </Typography>

          <Typography
            sx={{
              mt: 0.8,
              fontSize: 14,
              fontWeight: 700,
              color: "text.primary",
            }}
          >
            {review.experienceName}
          </Typography>

          <Typography
            sx={{
              mt: 0.4,
              fontSize: 11.5,
              color: "text.secondary",
            }}
          >
            {review.category}
          </Typography>
        </Box>

        <Box sx={{ mt: 3 }}>
          <Typography
            sx={{
              fontSize: 12,
              fontWeight: 700,
              color: "text.secondary",
              mb: 1,
            }}
          >
            Customer Rating
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
            }}
          >
            {[1, 2, 3, 4, 5].map((value) => (
              <Star
                key={value}
                size={21}
                fill={value <= review.rating ? "#D99525" : "none"}
                color={value <= review.rating ? "#D99525" : "#C7CECC"}
              />
            ))}

            <Typography
              sx={{
                ml: 0.8,
                fontSize: 13,
                fontWeight: 800,
                color: "text.primary",
              }}
            >
              {review.rating}.0 / 5
            </Typography>
          </Box>
        </Box>

        <Box sx={{ mt: 3 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.8,
              mb: 1,
            }}
          >
            <MessageSquareText size={15} color="#7C8988" />

            <Typography
              sx={{
                fontSize: 12,
                fontWeight: 700,
                color: "text.secondary",
              }}
            >
              Customer Review
            </Typography>
          </Box>

          <Box
            sx={{
              p: 2,
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 2,
            }}
          >
            <Typography
              sx={{
                fontSize: 13,
                lineHeight: 1.8,
                color: "text.primary",
              }}
            >
              {review.comment}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 3 }} />

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <CalendarDays size={16} color="#7C8988" />

            <Box>
              <Typography
                sx={{
                  fontSize: 10.5,
                  color: "text.secondary",
                }}
              >
                Review Date
              </Typography>

              <Typography
                sx={{
                  mt: 0.3,
                  fontSize: 12,
                  fontWeight: 700,
                  color: "text.primary",
                }}
              >
                {formattedDate}
              </Typography>
            </Box>
          </Box>

          <Chip
            size="small"
            label={review.status}
            sx={{
              height: 26,
              borderRadius: 1.5,
              fontSize: 10.5,
              fontWeight: 700,
              textTransform: "capitalize",
              ...statusStyle,
            }}
          />
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default ReviewDetailsDialog;