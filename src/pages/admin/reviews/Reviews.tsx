import { useState } from "react";

import {
  Box,
  Stack,
} from "@mui/material";

import AdminPageHeader from "../../../components/admin/common/AdminPageHeader";

import ReviewStats from "../../../components/admin/reviews/ReviewStats";
import ReviewFilters from "../../../components/admin/reviews/ReviewFilters";
import ReviewTable from "../../../components/admin/reviews/ReviewTable";
import ReviewDetailsDialog from "../../../components/admin/reviews/ReviewDetailsDialog";

import { reviewsData } from "../../../services/json/admin/reviews";

import type { AdminReview } from "../../../types/interfaces/admin/review.interface";

const Reviews = () => {
  const [selectedReview, setSelectedReview] =
    useState<AdminReview | null>(null);

  const handleView = (review: AdminReview) => {
    setSelectedReview(review);
  };

  const handleClose = () => {
    setSelectedReview(null);
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 1600,
        mx: "auto",
        px: { xs: 1.5, sm: 2.5, lg: 3.5 },
        py: { xs: 2, sm: 3 },
        minWidth: 0,
      }}
    >
      <Stack spacing={{ xs: 2.5, md: 3 }}>
        <AdminPageHeader
          title="Reviews & Ratings"
          subtitle="Monitor customer feedback and experience ratings."
        />

        <ReviewStats reviews={reviewsData} />

        <ReviewFilters
          search=""
          status="all"
          rating="all"
          sort="newest"
        />

        <ReviewTable
          reviews={reviewsData}
          onView={handleView}
        />

        <ReviewDetailsDialog
          open={Boolean(selectedReview)}
          review={selectedReview}
          onClose={handleClose}
        />
      </Stack>
    </Box>
  );
};

export default Reviews;