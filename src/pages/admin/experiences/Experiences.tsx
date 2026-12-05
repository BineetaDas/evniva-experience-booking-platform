import { useEffect } from "react";

import { Box, Button } from "@mui/material";

import { Plus } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import AdminPageHeader from "../../../components/admin/common/AdminPageHeader";

import ExperienceStats from "../../../components/admin/experiences/ExperienceStats";
import ExperienceFilters from "../../../components/admin/experiences/ExperienceFilters";
import ExperienceTable from "../../../components/admin/experiences/ExperienceTable";
import ExperienceForm from "../../../components/admin/experiences/ExperienceForm";
import ExperienceDetails from "../../../components/admin/experiences/ExperienceDetails";

import { getCategoriesThunk } from "../../../store/slice/admin/category.slice";

import {
  getExperiencesThunk,
  getExperienceStatsThunk,
  openAddExperienceForm,
  openEditExperienceForm,
  openViewExperience,
  closeExperienceForm,
} from "../../../store/slice/admin/experience.slice";

const Experiences = () => {
  const dispatch = useAppDispatch();

  const {
    experiences,
    stats,
    search,
    status,
    sort,
    page,
    limit,
    formOpen,
    formMode,
    selectedExperience,
  } = useAppSelector((state) => state.experience);

  const categories = useAppSelector((state) => state.category.categories);

  useEffect(() => {
    if (categories.length === 0) {
      dispatch(
        getCategoriesThunk({
          page: 1,
          limit: 100,
          search: "",
          status: "all",
          sort: "newest",
        }),
      );
    }
  }, [dispatch, categories.length]);

  useEffect(() => {
    dispatch(
      getExperiencesThunk({
        page,
        limit,
        search,
        status,
        sort,
      }),
    );
  }, [dispatch, page, limit, search, status, sort]);

  useEffect(() => {
    dispatch(getExperienceStatsThunk());
  }, [dispatch]);

  return (
    <Box
      sx={{
        maxWidth: 1600,
        mx: "auto",
        px: { xs: 1.5, sm: 2.5, lg: 3.5 },
        py: { xs: 2, sm: 3 },
      }}
    >
      <Box
        sx={{
          mb: { xs: 2.5, md: 3 },
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "stretch", sm: "center" },
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
          }}
        >
          <AdminPageHeader
            title="Experiences"
            subtitle="Manage movies, events, plays and activities."
          />
        </Box>

        <Button
          variant="contained"
          startIcon={<Plus size={18} />}
          onClick={() => dispatch(openAddExperienceForm())}
          sx={{
            bgcolor: "#06272a",
            color: "#fff",
            border: "1px solid rgba(6,39,42,0.12)",
            borderRadius: 2.5,
            px: 2.5,
            py: 1.15,
            minHeight: 44,
            textTransform: "none",
            fontWeight: 600,
            fontSize: 14,
            fontFamily: "Manrope",
            whiteSpace: "nowrap",
            flexShrink: 0,
            alignSelf: { xs: "stretch", sm: "center" },
            boxShadow: "none",
            "& .MuiButton-startIcon": {
              mr: 1,
            },
            "&:hover": {
              bgcolor: "#0d3b3d",
              borderColor: "rgba(255,90,54,0.3)",
              boxShadow: "none",
            },
            "&:active": {
              bgcolor: "#16494b",
            },
          }}
        >
          Add Experience
        </Button>
      </Box>

      <Box sx={{ mb: { xs: 2.5, md: 3 } }}>
        <ExperienceStats stats={stats} />
      </Box>

      <Box sx={{ mb: { xs: 2.5, md: 3 } }}>
        <ExperienceFilters />
      </Box>

      <ExperienceTable
        experiences={experiences}
        onView={(experience) => dispatch(openViewExperience(experience))}
        onEdit={(experience) => dispatch(openEditExperienceForm(experience))}
      />

      {formOpen && formMode && (
        <ExperienceForm
          mode={formMode}
          initialData={selectedExperience}
          onClose={() => dispatch(closeExperienceForm())}
        />
      )}

      <ExperienceDetails />
    </Box>
  );
};

export default Experiences;
