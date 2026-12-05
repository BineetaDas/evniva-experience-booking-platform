import {
  Box,
  Paper,
  Button,
  Divider,
  IconButton,
  Typography,
  Dialog,
  Chip,
  FormHelperText,
} from "@mui/material";

import { X, ImagePlus, FileText, Layers3, Upload, Check } from "lucide-react";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import type { InferType } from "yup";

import DynamicInput from "../../common/DynamicInput";

import { categoryInputData } from "../../../services/json/admin/category.json";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  createCategoryThunk,
  setCategoryFormData,
  updateCategoryThunk,
  uploadCategoryImageThunk,
} from "../../../store/slice/admin/category.slice";

import type {
  CategoryFormData,
  CategoryFormProps,
} from "../../../types/interfaces/admin/category.interface";

import { getCategoryImageUrlfns } from "../../../services/helper/api-functions/category.function";
import { categorySchema } from "../../../services/validation/admin/category.validation";

type CategorySubmitData = InferType<typeof categorySchema>;

const sectionTitleSx = {
  fontSize: 14,
  fontWeight: 800,
  color: "#102022",
};

const sectionDescriptionSx = {
  fontSize: 12,
  color: "#89958F",
  mt: 0.6,
  lineHeight: 1.7,
};

const CategoryForm = ({ mode, onClose }: CategoryFormProps) => {
  const dispatch = useAppDispatch();

  const {
    formData,
    imagePreview,
    selectedCategory,
    isLoading,
    isImageUploading,
    error,
  } = useAppSelector((state) => state.category);

  const isEdit = mode === "edit";

  const {
    register,
    handleSubmit: handleFormSubmit,
    setValue,
    formState: { errors },
  } = useForm<CategoryFormData, unknown, CategorySubmitData>({
    resolver: yupResolver(categorySchema),
    defaultValues: formData,
  });

  const currentImage =
    imagePreview ||
    (formData.image ? getCategoryImageUrlfns(formData.image) : null);

  const handleChange = (
    field: keyof CategoryFormData,
    value: string | boolean | null,
  ) => {
    dispatch(
      setCategoryFormData({
        [field]: value,
      }),
    );
  };

  const handleImageChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const result = await dispatch(uploadCategoryImageThunk(file));

    if (uploadCategoryImageThunk.fulfilled.match(result)) {
      setValue("image", result.payload.fileId, {
        shouldValidate: true,
        shouldDirty: true,
      });
    }

    event.target.value = "";
  };

  const onSubmit = async (data: CategorySubmitData): Promise<void> => {
    if (isImageUploading) return;

    const payload = {
      name: data.name.trim(),
      description: data.description.trim(),
      image: data.image,
      isActive: data.isActive,
    };

    if (isEdit && selectedCategory) {
      await dispatch(
        updateCategoryThunk({
          categoryId: selectedCategory.$id,
          data: payload,
          oldImageId: selectedCategory.image,
        }),
      );

      return;
    }

    await dispatch(createCategoryThunk(payload));
  };

  return (
    <Dialog
      open
      onClose={onClose}
      fullWidth
      maxWidth="md"
      scroll="paper"
      slotProps={{
        paper: {
          sx: {
            borderRadius: 3,
            bgcolor: "#FDFCF9",
            overflow: "hidden",
            maxHeight: "92vh",
            border: "1px solid #E6EAE4",
            boxShadow: "0 24px 70px rgba(6,39,42,0.16)",
          },
        },
      }}
    >
      <Paper
        component="form"
        onSubmit={handleFormSubmit(onSubmit)}
        elevation={0}
        sx={{
          width: "100%",
          bgcolor: "#FDFCF9",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          maxHeight: "92vh",
        }}
      >
        {/* Header */}
        <Box
          sx={{
            px: { xs: 2.5, sm: 3.5 },
            py: 2.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.8,
              minWidth: 0,
            }}
          >
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: 2,
                bgcolor: "#EAF0E9",
                color: "#16494B",
                display: "grid",
                placeItems: "center",
                flexShrink: 0,
              }}
            >
              <Layers3 size={20} strokeWidth={1.8} />
            </Box>

            <Box sx={{ minWidth: 0 }}>
              <Typography
                sx={{
                  fontFamily: '"DM Serif Display", serif',
                  fontSize: { xs: 23, sm: 27 },
                  color: "#102022",
                  lineHeight: 1.2,
                  fontWeight: 400,
                }}
              >
                {isEdit ? "Edit Category" : "Add Category"}
              </Typography>

              <Typography
                sx={{
                  fontSize: 11.5,
                  color: "#89958F",
                  mt: 0.6,
                }}
              >
                {isEdit
                  ? "Update your category information"
                  : "Create a new experience category"}
              </Typography>
            </Box>
          </Box>

          <IconButton
            onClick={onClose}
            aria-label="Close form"
            sx={{
              width: 36,
              height: 36,
              border: "1px solid #E4E8E2",
              borderRadius: 1.8,
              color: "#788581",
              flexShrink: 0,
              transition: "all 0.2s ease",
              "&:hover": {
                bgcolor: "#F0F3ED",
                borderColor: "#C8D2C9",
                color: "#06272A",
              },
            }}
          >
            <X size={17} />
          </IconButton>
        </Box>

        <Divider sx={{ borderColor: "#E9ECE6" }} />

        {/* Form Content */}
        <Box
          sx={{
            px: { xs: 2.5, sm: 3.5 },
            py: 3,
            flex: 1,
            minHeight: 0,
            maxHeight: { xs: "65vh", sm: "70vh" },
            overflowY: "auto",
            overflowX: "hidden",
            scrollbarWidth: "thin",
            scrollbarColor: "#D5DDD5 transparent",
          }}
        >
          {/* Basic Information */}
          <Box sx={{ mb: 3 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                mb: 0.5,
              }}
            >
              <Box
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: 1.5,
                  bgcolor: "#F0F3ED",
                  color: "#16494B",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <FileText size={15} />
              </Box>

              <Typography sx={sectionTitleSx}>Basic Information</Typography>
            </Box>

            <Typography sx={sectionDescriptionSx}>
              Enter the details to organize your experiences.
            </Typography>

            <Box
              sx={{
                mt: 2.5,
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, minmax(0, 1fr))",
                },
                gap: 2,
              }}
            >
              {categoryInputData.map((input) => (
                <Box key={input.name} sx={{ gridColumn: "1 / -1" }}>
                  <Typography
                    sx={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: "#64736E",
                      mb: 0.8,
                    }}
                  >
                    {input.label}
                  </Typography>

                  <DynamicInput
                    label={input.label}
                    hideLabel
                    type={input.type}
                    placeholder={input.placeholder}
                    multiline={input.multiline ?? false}
                    minRows={input.minRows}
                    size="small"
                    error={!!errors[input.name]}
                    helperText={errors[input.name]?.message}
                    register={register(input.name, {
                      onChange: (event) =>
                        handleChange(input.name, event.target.value),
                    })}
                    sx={
                      input.name === "description"
                        ? {
                            "& .MuiOutlinedInput-root": {
                              minHeight: "auto",
                              alignItems: "flex-start",
                              py: 1,
                            },
                          }
                        : undefined
                    }
                  />
                </Box>
              ))}

              {/* Status */}
              <Box sx={{ gridColumn: "1 / -1" }}>
                <Typography
                  sx={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: "#64736E",
                    mb: 0.8,
                  }}
                >
                  Category status
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 2,
                    flexWrap: "wrap",
                    p: 1.5,
                    border: "1px solid #E4E8E2",
                    borderRadius: 2,
                    bgcolor: "#FFFFFF",
                  }}
                >
                  <Box>
                    <Typography
                      sx={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: "#102022",
                      }}
                    >
                      {formData.isActive
                        ? "Active category"
                        : "Inactive category"}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: 11,
                        color: "#89958F",
                        mt: 0.4,
                      }}
                    >
                      {formData.isActive
                        ? "This category is visible to visitors."
                        : "This category is hidden from visitors."}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      gap: 0.8,
                      p: 0.5,
                      bgcolor: "#F3F5F0",
                      borderRadius: 1.8,
                    }}
                  >
                    <Button
                      onClick={() => {
                        handleChange("isActive", true);
                        setValue("isActive", true, {
                          shouldDirty: true,
                        });
                      }}
                      startIcon={
                        formData.isActive ? <Check size={13} /> : undefined
                      }
                      sx={{
                        minWidth: 76,
                        px: 1.5,
                        py: 0.7,
                        borderRadius: 1.4,
                        bgcolor: formData.isActive ? "#06272A" : "transparent",
                        color: formData.isActive ? "#FFFFFF" : "#7C8984",
                        fontSize: 11,
                        fontWeight: 700,
                        "&:hover": {
                          bgcolor: formData.isActive ? "#16494B" : "#E8ECE6",
                        },
                      }}
                    >
                      Active
                    </Button>

                    <Button
                      onClick={() => {
                        handleChange("isActive", false);
                        setValue("isActive", false, {
                          shouldDirty: true,
                        });
                      }}
                      sx={{
                        minWidth: 76,
                        px: 1.5,
                        py: 0.7,
                        borderRadius: 1.4,
                        bgcolor: !formData.isActive ? "#06272A" : "transparent",
                        color: !formData.isActive ? "#FFFFFF" : "#7C8984",
                        fontSize: 11,
                        fontWeight: 700,
                        "&:hover": {
                          bgcolor: !formData.isActive ? "#16494B" : "#E8ECE6",
                        },
                      }}
                    >
                      Inactive
                    </Button>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>

          <Divider sx={{ mb: 3, borderColor: "#E9ECE6" }} />

          {/* Category Image */}
          <Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                mb: 0.5,
              }}
            >
              <Box
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: 1.5,
                  bgcolor: "#F0F3ED",
                  color: "#16494B",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <ImagePlus size={15} />
              </Box>

              <Typography sx={sectionTitleSx}>Category Cover Image</Typography>
            </Box>

            <Typography sx={sectionDescriptionSx}>
              Add a cover image to give this category a visual identity.
            </Typography>

            {/* Upload Area */}
            <Box
              sx={{
                mt: 2,
                p: 1.5,
                border: errors.image
                  ? "1px solid #E58B80"
                  : "1px solid #E4E8E2",
                borderRadius: 2.5,
                bgcolor: errors.image ? "#FFFAF9" : "#FFFFFF",
                transition: "border-color 0.2s ease",
              }}
            >
              {currentImage ? (
                <Box>
                  <Box
                    sx={{
                      position: "relative",
                      borderRadius: 2,
                      overflow: "hidden",
                      bgcolor: "#F0F3ED",
                    }}
                  >
                    <Box
                      component="img"
                      src={currentImage}
                      alt={formData.name || "Category"}
                      sx={{
                        width: "100%",
                        height: { xs: 180, sm: 220 },
                        objectFit: "cover",
                        display: "block",
                      }}
                    />

                    <Chip
                      label="Image preview"
                      size="small"
                      sx={{
                        position: "absolute",
                        left: 12,
                        bottom: 12,
                        bgcolor: "rgba(255,253,248,0.94)",
                        color: "#16494B",
                        fontSize: 10,
                        fontWeight: 700,
                        borderRadius: 1.5,
                      }}
                    />
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 2,
                      flexWrap: "wrap",
                      mt: 1.8,
                    }}
                  >
                    <Box>
                      <Typography
                        sx={{
                          fontSize: 12,
                          fontWeight: 700,
                          color: "#102022",
                        }}
                      >
                        Cover image selected
                      </Typography>

                      <Typography
                        sx={{
                          fontSize: 11,
                          color: "#89958F",
                          mt: 0.4,
                        }}
                      >
                        You can replace it anytime.
                      </Typography>
                    </Box>

                    <Button
                      component="label"
                      variant="outlined"
                      startIcon={<Upload size={15} />}
                      disabled={isImageUploading}
                      sx={{
                        borderRadius: 1.8,
                        fontSize: 11.5,
                        fontWeight: 700,
                        borderColor: "#DCE3DC",
                        color: "#16494B",
                        px: 1.8,
                        "&:hover": {
                          borderColor: "#16494B",
                          bgcolor: "#F2F5F0",
                        },
                      }}
                    >
                      {isImageUploading ? "Uploading..." : "Change image"}

                      <input
                        hidden
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                      />
                    </Button>
                  </Box>
                </Box>
              ) : (
                <Box
                  sx={{
                    py: { xs: 3, sm: 3.5 },
                    px: 2,
                    textAlign: "center",
                    border: errors.image
                      ? "1px dashed #E58B80"
                      : "1px dashed #C9D4CB",
                    borderRadius: 2,
                    bgcolor: errors.image ? "#FFF7F5" : "#F8F9F6",
                    transition: "border-color 0.2s ease",
                    "&:hover": {
                      borderColor: errors.image ? "#D96B5F" : "#16494B",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      mx: "auto",
                      mb: 1.5,
                      display: "grid",
                      placeItems: "center",
                      borderRadius: 2,
                      bgcolor: "#EAF0E9",
                      color: "#16494B",
                    }}
                  >
                    <ImagePlus size={21} />
                  </Box>

                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 800,
                      color: "#102022",
                    }}
                  >
                    Upload category image
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 11.5,
                      color: "#89958F",
                      mt: 0.7,
                    }}
                  >
                    Choose an image to represent this category
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 10.5,
                      color: "#A0AAA4",
                      mt: 0.5,
                    }}
                  >
                    Recommended size: 1200 × 800 px
                  </Typography>

                  <Button
                    component="label"
                    variant="contained"
                    startIcon={<Upload size={15} />}
                    disabled={isImageUploading}
                    sx={{
                      mt: 2,
                      borderRadius: 1.8,
                      fontSize: 11.5,
                      fontWeight: 700,
                      bgcolor: "#06272A",
                      color: "#FFFDF8",
                      px: 2.2,
                      py: 1,
                      "&:hover": {
                        bgcolor: "#16494B",
                      },
                    }}
                  >
                    {isImageUploading ? "Uploading..." : "Choose image"}

                    <input
                      hidden
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                    />
                  </Button>
                </Box>
              )}
            </Box>

            {errors.image && (
              <FormHelperText error sx={{ ml: 1.5, mt: 0.75 }}>
                {errors.image.message}
              </FormHelperText>
            )}
          </Box>

          {/* Error */}
          {error && (
            <Box
              sx={{
                mt: 2,
                px: 1.8,
                py: 1.4,
                borderRadius: 1.8,
                border: "1px solid #F0C9C3",
                bgcolor: "#FFF7F5",
              }}
            >
              <Typography
                sx={{
                  fontSize: 12,
                  color: "#C63D32",
                }}
              >
                {error}
              </Typography>
            </Box>
          )}
        </Box>

        <Divider sx={{ borderColor: "#E9ECE6" }} />

        {/* Footer */}
        <Box
          sx={{
            px: { xs: 2.5, sm: 3.5 },
            py: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            flexWrap: "wrap",
            bgcolor: "#F7F7F2",
          }}
        >
          <Typography
            sx={{
              fontSize: 11,
              color: "#89958F",
              lineHeight: 1.6,
            }}
          >
            {isEdit
              ? "Review your changes before saving."
              : "Complete the details to create your category."}
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.2,
            }}
          >
            <Button
              variant="outlined"
              onClick={onClose}
              sx={{
                px: 2.2,
                py: 1,
                borderColor: "#E0E5DE",
                color: "#64736E",
                borderRadius: 1.8,
                fontSize: 12,
                fontWeight: 700,
                "&:hover": {
                  borderColor: "#B8C5BB",
                  bgcolor: "#F0F3ED",
                },
              }}
            >
              Cancel
            </Button>

            <Button
              variant="contained"
              type="submit"
              disabled={isLoading || isImageUploading}
              sx={{
                px: 2.5,
                py: 1,
                bgcolor: "#06272A",
                color: "#FFFDF8",
                borderRadius: 1.8,
                fontSize: 12,
                fontWeight: 800,
                "&:hover": {
                  bgcolor: "#16494B",
                },
                "&.Mui-disabled": {
                  bgcolor: "#E1E7E0",
                  color: "#89958F",
                },
              }}
            >
              {isLoading
                ? "Saving..."
                : isEdit
                  ? "Save Changes"
                  : "Create Category"}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Dialog>
  );
};

export default CategoryForm;
