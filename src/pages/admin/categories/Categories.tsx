import { useEffect } from "react";

import { Box, Button } from "@mui/material";

import { Plus } from "lucide-react";
import { useDispatch } from "react-redux";

import AdminPageHeader from "../../../components/admin/common/AdminPageHeader";

import {
  openAddCategoryForm,
  openEditCategoryForm,
  closeCategoryForm,
  openViewCategory,
  getCategoriesThunk,
  getCategoryStatsThunk,
} from "../../../store/slice/admin/category.slice";

import CategoryStats from "../../../components/admin/categories/CategoryStats";
import CategoryFilters from "../../../components/admin/categories/CategoryFilters";
import CategoryTable from "../../../components/admin/categories/CategoryTable";
import CategoryForm from "../../../components/admin/categories/CategoryForm";
import ViewCategory from "../../../components/admin/categories/ViewCategory";

import type { AppDispatch } from "../../../types/type/redux.type";
import { useAppSelector } from "../../../hooks/useRedux";

const Categories = () => {
  const dispatch = useDispatch<AppDispatch>();

  const {
    categories,
    total,
    stats,
    search,
    status,
    sort,
    page,
    limit,
    formOpen,
    formMode,
  } = useAppSelector((state) => state.category);

  useEffect(() => {
    dispatch(
      getCategoriesThunk({
        page,
        limit,
        search,
        status,
        sort,
      }),
    );
  }, [dispatch, page, limit, search, status, sort]);

  useEffect(() => {
    dispatch(getCategoryStatsThunk());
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
            title="Categories"
            subtitle="Manage your experience categories"
          />
        </Box>

        <Button
          variant="contained"
          startIcon={<Plus size={18} />}
          onClick={() => dispatch(openAddCategoryForm())}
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
          Add Category
        </Button>
      </Box>

      <Box
        sx={{
          mb: { xs: 2.5, md: 3 },
        }}
      >
        <CategoryStats stats={stats} />
      </Box>

      <Box
        sx={{
          mb: { xs: 2.5, md: 3 },
        }}
      >
        <CategoryFilters />
      </Box>

      <Box
        sx={{
          bgcolor: "background.paper",
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <CategoryTable
          categories={categories}
          page={page}
          limit={limit}
          total={total}
          onView={(category) => dispatch(openViewCategory(category))}
          onEdit={(category) => dispatch(openEditCategoryForm(category))}
        />
      </Box>

      {formOpen && formMode && (
        <CategoryForm
          mode={formMode}
          onClose={() => dispatch(closeCategoryForm())}
        />
      )}

      <ViewCategory />
    </Box>
  );
};

export default Categories;
