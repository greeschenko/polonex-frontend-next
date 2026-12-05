import { createMuiTheme } from "@material-ui/core/styles";

// Точно як у React-версії (polonex-frontend/src/App.js).
export const theme = createMuiTheme({
  palette: {
    primary: {
      main: "#666fef",
    },
    secondary: {
      main: "#EC7F5A",
      contrastText: "#fff",
    },
  },
  typography: {
    fontFamily: ["TTNorms-Medium", "Roboto", "Arial", "sans-serif"].join(","),
  },
});
