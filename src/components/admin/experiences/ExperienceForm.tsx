
import { useEffect } from "react";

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
  TextField,
  MenuItem,
} from "@mui/material";

import { X, ImagePlus, FileText, Layers3, Upload, Check } from "lucide-react";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import DynamicInput from "../../common/DynamicInput";

import { experienceInputData } from "../../../services/json/admin/experience.json";

import { experienceValidationSchema } from "../../../services/validation/admin/experience.validation";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  setExperienceFormData,
  clearExperienceError,
  createExperienceThunk,
  updateExperienceThunk,
  uploadExperienceImageThunk,
} from "../../../store/slice/admin/experience.slice";

import { getCategoriesThunk } from "../../../store/slice/admin/category.slice";

import { getExperienceImageUrlfns } from "../../../services/helper/api-functions/experience.function";

import type {
  ExperienceFormData,
  ExperienceFormProps,
  ExperiencePayload,
} from "../../../types/interfaces/admin/experience.interface";

import type { ExperienceStatus } from "../../../types/type/admin/experience.type";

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

const fieldLabelSx = {
  fontSize: 11,
  fontWeight: 700,
  color: "#64736E",
  mb: 0.8,
};

const ExperienceForm = ({
  mode,
  initialData,
  onClose,
}: ExperienceFormProps) => {
  const dispatch = useAppDispatch();

  const {
    formData,
    imagePreview,
    selectedExperience,
    isLoading,
    isImageUploading,
    error,
  } = useAppSelector((state) => state.experience);

  const categories = useAppSelector((state) => state.category.categories);

  const isEdit = mode === "edit";

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ExperienceFormData>({
    resolver: yupResolver(experienceValidationSchema),
    defaultValues: formData,
  });

  useEffect(() => {
    reset(formData);
    dispatch(clearExperienceError());
  }, [mode, initialData?.$id, reset, dispatch]);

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

  const availableCategories = categories.filter(
    (category) =>
      category.isActive ||
      (isEdit &&
        category.$id === (formData.categoryId || initialData?.categoryId)),
  );

  const currentImage =
    imagePreview ||
    (formData.thumbnail ? getExperienceImageUrlfns(formData.thumbnail) : null);

  const generateSlug = (value: string) =>
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  const handleChange = (
    field: keyof ExperienceFormData,
    value: string | number | boolean | null,
  ) => {
    if (field === "title") {
      const title = String(value);
      const slug = generateSlug(title);

      dispatch(
        setExperienceFormData({
          title,
          slug,
        }),
      );

      setValue("slug", slug, {
        shouldValidate: true,
        shouldDirty: true,
      });

      return;
    }

    dispatch(
      setExperienceFormData({
        [field]: value,
      } as Partial<ExperienceFormData>),
    );
  };

  const handleImageChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    try {
      const result = await dispatch(uploadExperienceImageThunk(file)).unwrap();

      setValue("thumbnail", result.fileId, {
        shouldValidate: true,
        shouldDirty: true,
      });

      handleChange("thumbnail", result.fileId);
    } catch {
      // Upload error is handled by Redux.
    } finally {
      event.target.value = "";
    }
  };

  const onSubmit = async (data: ExperienceFormData): Promise<void> => {
    if (isImageUploading) return;

    const payload: ExperiencePayload = {
      ...data,
      title: data.title.trim(),
      slug: generateSlug(data.title),
      shortDescription: data.shortDescription.trim(),
      description: data.description.trim(),
      location: data.location.trim(),
      organizerId: data.organizerId || null,
      endDate: data.endDate || null,
      startTime: data.startTime || null,
      endTime: data.endTime || null,
      price: Number(data.price),
    };

    try {
      if (isEdit && selectedExperience) {
        await dispatch(
          updateExperienceThunk({
            experienceId: selectedExperience.$id,
            data: payload,
            oldImageId: selectedExperience.thumbnail || null,
          }),
        ).unwrap();
      } else {
        await dispatch(createExperienceThunk(payload)).unwrap();
      }
    } catch {
      // Form error is handled by Redux.
    }
  };

  const statusOptions: {
    value: ExperienceStatus;
    label: string;
  }[] = [
    { value: "draft", label: "Draft" },
    { value: "pending", label: "Pending" },
    { value: "published", label: "Published" },
    { value: "rejected", label: "Rejected" },
    { value: "inactive", label: "Inactive" },
  ];

  const basicInputs = experienceInputData.filter((input) =>
    ["title"].includes(input.name),
  );

  const descriptionInputs = experienceInputData.filter((input) =>
    ["shortDescription", "description"].includes(input.name),
  );

  const detailInputs = experienceInputData.filter((input) =>
    [
      "location",
      "price",
      "startDate",
      "endDate",
      "startTime",
      "endTime",
    ].includes(input.name),
  );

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
        onSubmit={handleSubmit(onSubmit)}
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
                {isEdit ? "Edit Experience" : "Add Experience"}
              </Typography>

              <Typography
                sx={{
                  fontSize: 11.5,
                  color: "#89958F",
                  mt: 0.6,
                }}
              >
                {isEdit
                  ? "Update your experience information"
                  : "Create a new experience for your platform"}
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
              Enter the basic details of your experience.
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
              {basicInputs.map((input) => {
                const fieldName = input.name as "title";

                return (
                  <Box key={input.name}>
                    <Typography sx={fieldLabelSx}>{input.label}</Typography>

                    <DynamicInput
                      label={input.label}
                      hideLabel
                      type={input.type}
                      placeholder={input.placeholder}
                      size="small"
                      error={!!errors[fieldName]}
                      helperText={errors[fieldName]?.message}
                      register={register(fieldName, {
                        onChange: (event) =>
                          handleChange(fieldName, event.target.value),
                      })}
                    />
                  </Box>
                );
              })}

              <Box sx={{ gridColumn: "1 / -1" }}>
                <Typography sx={fieldLabelSx}>Category</Typography>

                <TextField
                  select
                  fullWidth
                  size="small"
                  value={formData.categoryId || ""}
                  slotProps={{
                    select: {
                      displayEmpty: true,
                      renderValue: (selected) => {
                        if (!selected) {
                          return (
                            <Box component="span" sx={{ color: "#89958F" }}>
                              Select a category
                            </Box>
                          );
                        }

                        const selectedCategory = categories.find(
                          (category) =>
                            category.$id === String(selected),
                        );

                        if (!selectedCategory) {
                          return (
                            <Box component="span" sx={{ color: "#89958F" }}>
                              Select a category
                            </Box>
                          );
                        }

                        return (
                          <>
                            {selectedCategory.name}
                            {!selectedCategory.isActive && " (Inactive)"}
                          </>
                        );
                      },
                    },
                  }}
                  error={!!errors.categoryId}
                  helperText={errors.categoryId?.message}
                  onChange={(event) => {
                    const value = event.target.value;

                    setValue("categoryId", value, {
                      shouldValidate: true,
                      shouldDirty: true,
                    });

                    handleChange("categoryId", value);
                  }}
                >
                  <MenuItem value="" disabled>
                    Select a category
                  </MenuItem>

                  {availableCategories.length > 0 ? (
                    availableCategories.map((category) => (
                      <MenuItem key={category.$id} value={category.$id}>
                        {category.name}
                        {!category.isActive && " (Inactive)"}
                      </MenuItem>
                    ))
                  ) : (
                    <MenuItem value="" disabled>
                      No active categories available
                    </MenuItem>
                  )}
                </TextField>
              </Box>
            </Box>
          </Box>

          <Divider sx={{ mb: 3, borderColor: "#E9ECE6" }} />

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

              <Typography sx={sectionTitleSx}>Description</Typography>
            </Box>

            <Typography sx={sectionDescriptionSx}>
              Provide a short summary and detailed description.
            </Typography>

            <Box
              sx={{
                mt: 2.5,
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: 2,
              }}
            >
              {descriptionInputs.map((input) => {
                const fieldName = input.name as
                  | "shortDescription"
                  | "description";

                return (
                  <Box key={input.name}>
                    <Typography sx={fieldLabelSx}>{input.label}</Typography>

                    <DynamicInput
                      label={input.label}
                      hideLabel
                      type={input.type}
                      placeholder={input.placeholder}
                      multiline={input.multiline ?? false}
                      minRows={input.minRows}
                      size="small"
                      error={!!errors[fieldName]}
                      helperText={errors[fieldName]?.message}
                      register={register(fieldName, {
                        onChange: (event) =>
                          handleChange(fieldName, event.target.value),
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
                );
              })}
            </Box>
          </Box>

          <Divider sx={{ mb: 3, borderColor: "#E9ECE6" }} />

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
                <Layers3 size={15} />
              </Box>

              <Typography sx={sectionTitleSx}>Experience Details</Typography>
            </Box>

            <Typography sx={sectionDescriptionSx}>
              Add the location, schedule and pricing information.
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
              {detailInputs.map((input) => {
                const fieldName = input.name as
                  | "location"
                  | "price"
                  | "startDate"
                  | "endDate"
                  | "startTime"
                  | "endTime";

                return (
                  <Box key={input.name}>
                    <Typography sx={fieldLabelSx}>{input.label}</Typography>

                    <DynamicInput
                      label={input.label}
                      hideLabel
                      type={input.type}
                      placeholder={input.placeholder}
                      size="small"
                      error={!!errors[fieldName]}
                      helperText={errors[fieldName]?.message}
                      register={register(fieldName, {
                        valueAsNumber: input.name === "price",
                        onChange: (event) => {
                          const value =
                            input.name === "price"
                              ? Number(event.target.value)
                              : event.target.value;

                          handleChange(fieldName, value);
                        },
                      })}
                    />
                  </Box>
                );
              })}
            </Box>
          </Box>

          <Divider sx={{ mb: 3, borderColor: "#E9ECE6" }} />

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
                <ImagePlus size={15} />
              </Box>

              <Typography sx={sectionTitleSx}>
                Experience Cover Image
              </Typography>
            </Box>

            <Typography sx={sectionDescriptionSx}>
              Upload an image to represent this experience.
            </Typography>

            <Box
              sx={{
                mt: 2,
                p: 1.5,
                border: errors.thumbnail
                  ? "1px solid #E58B80"
                  : "1px solid #E4E8E2",
                borderRadius: 2.5,
                bgcolor: errors.thumbnail ? "#FFFAF9" : "#FFFFFF",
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
                      alt={formData.title || "Experience"}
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
                    border: errors.thumbnail
                      ? "1px dashed #E58B80"
                      : "1px dashed #C9D4CB",
                    borderRadius: 2,
                    bgcolor: errors.thumbnail ? "#FFF7F5" : "#F8F9F6",
                    "&:hover": {
                      borderColor: errors.thumbnail ? "#D96B5F" : "#16494B",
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
                    Upload experience image
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 11.5,
                      color: "#89958F",
                      mt: 0.7,
                    }}
                  >
                    Choose an image to represent this experience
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

            {errors.thumbnail && (
              <FormHelperText error sx={{ ml: 1.5, mt: 0.75 }}>
                {errors.thumbnail.message}
              </FormHelperText>
            )}
          </Box>

          <Divider sx={{ mb: 3, borderColor: "#E9ECE6" }} />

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
                <Check size={15} />
              </Box>

              <Typography sx={sectionTitleSx}>Publishing</Typography>
            </Box>

            <Typography sx={sectionDescriptionSx}>
              Set the publishing status and featured visibility.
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
              <Box>
                <Typography sx={fieldLabelSx}>Experience status</Typography>

                <TextField
                  select
                  fullWidth
                  size="small"
                  value={formData.status}
                  error={!!errors.status}
                  helperText={errors.status?.message}
                  {...register("status")}
                  onChange={(event) => {
                    const value = event.target.value as ExperienceStatus;

                    setValue("status", value, {
                      shouldValidate: true,
                      shouldDirty: true,
                    });

                    handleChange("status", value);
                  }}
                >
                  {statusOptions.map((status) => (
                    <MenuItem key={status.value} value={status.value}>
                      {status.label}
                    </MenuItem>
                  ))}
                </TextField>
              </Box>

              <Box>
                <Typography sx={fieldLabelSx}>Featured Experience</Typography>

                <TextField
                  select
                  fullWidth
                  size="small"
                  value={formData.isFeatured ? "yes" : "no"}
                  onChange={(event) => {
                    const value = event.target.value === "yes";

                    setValue("isFeatured", value, {
                      shouldDirty: true,
                      shouldValidate: true,
                    });

                    handleChange("isFeatured", value);
                  }}
                >
                  <MenuItem value="yes">Yes</MenuItem>
                  <MenuItem value="no">No</MenuItem>
                </TextField>
              </Box>
            </Box>
          </Box>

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
              : "Complete the details to create your experience."}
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
              disabled={isLoading || isImageUploading}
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
                  : "Create Experience"}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Dialog>
  );
};

export default ExperienceForm;
