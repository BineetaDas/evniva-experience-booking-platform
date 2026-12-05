import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",

    primary: {
      main: "#06272a",
      light: "#16494b",
      dark: "#0b3437",
      contrastText: "#ffffff",
    },

    secondary: {
      main: "#ff5a36",
      light: "#ff7a45",
      dark: "#e44828",
      contrastText: "#ffffff",
    },

    background: {
      default: "#f8f5ed",
      paper: "#fffdf8",
    },

    text: {
      primary: "#102022",
      secondary: "#7c8988",
    },

    success: {
      main: "#21865b",
      light: "#e7f5ed",
      dark: "#176b47",
    },

    warning: {
      main: "#d99525",
      light: "#fff4dc",
      dark: "#a96c12",
    },

    error: {
      main: "#d94343",
      light: "#fdecec",
      dark: "#b52d2d",
    },

    info: {
      main: "#3185a5",
      light: "#e8f4f8",
      dark: "#21647e",
    },

    divider: "#e5e9e6",

    common: {
      white: "#ffffff",
      black: "#000000",
    },
  },

  typography: {
    fontFamily: '"Manrope", sans-serif',

    h1: {
      fontFamily: '"DM Serif Display", serif',
      fontWeight: 400,
      fontSize: "3rem",
    },

    h2: {
      fontFamily: '"DM Serif Display", serif',
      fontWeight: 400,
      fontSize: "2.25rem",
    },

    h3: {
      fontFamily: '"DM Serif Display", serif',
      fontWeight: 400,
      fontSize: "1.875rem",
    },

    h4: {
      fontFamily: '"DM Serif Display", serif',
      fontWeight: 400,
      fontSize: "1.5rem",
    },

    h5: {
      fontFamily: '"DM Serif Display", serif',
      fontWeight: 400,
      fontSize: "1.25rem",
    },

    h6: {
      fontFamily: '"DM Serif Display", serif',
      fontWeight: 400,
      fontSize: "1.125rem",
    },

    subtitle1: {
      fontSize: "1rem",
      fontWeight: 600,
    },

    subtitle2: {
      fontSize: "0.875rem",
      fontWeight: 700,
    },

    body1: {
      fontSize: "1rem",
      fontWeight: 400,
      lineHeight: 1.6,
    },

    body2: {
      fontSize: "0.875rem",
      fontWeight: 400,
      lineHeight: 1.6,
    },

    button: {
      fontFamily: '"Manrope", sans-serif',
      fontSize: "0.875rem",
      fontWeight: 700,
      textTransform: "none",
    },

    caption: {
      fontSize: "0.75rem",
      fontWeight: 500,
    },

    overline: {
      fontSize: "0.6875rem",
      fontWeight: 700,
      letterSpacing: "0.08em",
    },
  },

  shape: {
    borderRadius: 12,
  },

  spacing: 8,

  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          margin: 0,
        },

        "*": {
          boxSizing: "border-box",
        },
      },
    },

    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },

      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: "9px 18px",
          fontWeight: 700,
        },
      },
    },

    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          minHeight: 46,
          borderRadius: 10,
          backgroundColor: "#fffdf8",
          fontFamily: '"Manrope", sans-serif',
          fontSize: 13,
          transition: "all 0.2s ease",

          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#E4E8E2",
          },

          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#9BAFA8",
          },

          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#16494B",
            borderWidth: "1.5px",
          },

          "&.Mui-error .MuiOutlinedInput-notchedOutline": {
            borderColor: "#E58B80",
            borderWidth: "1px",
          },

          "&.Mui-error:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#D96B5F",
          },

          "&.Mui-error.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#D96B5F",
            borderWidth: "1.5px",
          },
        },

        multiline: {
          minHeight: "auto",
        },
      },
    },

    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontFamily: '"Manrope", sans-serif',
          fontSize: 13,
          color: "#788581",

          "&.Mui-focused": {
            color: "#16494B",
          },

          "&.Mui-error": {
            color: "#C65D52",
          },
        },
      },
    },

    MuiFormHelperText: {
      styleOverrides: {
        root: {
          marginLeft: "12px",
          marginTop: "6px",
          fontSize: "12px",
          fontWeight: 500,

          "&.Mui-error": {
            color: "#C65D52",
          },
        },
      },
    },

    MuiTableCell: {
      styleOverrides: {
        root: {
          borderColor: "#e5e9e6",
          padding: "12px 16px",
        },

        head: {
          fontWeight: 700,
          color: "#102022",
        },

        body: {
          fontSize: "0.875rem",
        },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 700,
        },
      },
    },

    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: 13,
        },
      },
    },

    MuiPaginationItem: {
      styleOverrides: {
        root: {
          color: "#526160",
          fontWeight: 600,
          borderRadius: 8,
          minWidth: 32,
          height: 32,

          "&.Mui-selected": {
            backgroundColor: "#06272a",
            color: "#ffffff",

            "&:hover": {
              backgroundColor: "#16494b",
            },
          },

          "&.Mui-disabled": {
            opacity: 0.35,
          },
        },
      },
    },

    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 14,
        },
      },
    },
  },
});

export default theme;
