import { RouterProvider } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import { Provider } from "react-redux";

import Routes from "./routes/Router";
import theme from "./theme/theme";
import store from "./store/store";
import { CssBaseline } from "@mui/material";
import { Toaster } from "sonner";

const App = () => {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Toaster position="top-right" richColors closeButton duration={3000} />
        <RouterProvider router={Routes} />
      </ThemeProvider>
    </Provider>
  );
};

export default App;
