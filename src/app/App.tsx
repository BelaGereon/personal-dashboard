import { Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Box, CircularProgress } from "@mui/material";
import { DashboardLayout } from "./DashboardLayout";
import { HomePage } from "./HomePage";
import { toolRegistry } from "./toolRegistry";

function LoadingState() {
  return (
    <Box sx={{ display: "grid", placeItems: "center", minHeight: 240 }}>
      <CircularProgress size={28} />
    </Box>
  );
}

function NotFoundPage() {
  return (
    <Box sx={{ py: 8 }}>
      <Box component="h1" sx={{ typography: "h4", mb: 1 }}>
        Page not found
      </Box>
      <Box sx={{ color: "text.secondary" }}>
        This route is not registered in the dashboard.
      </Box>
    </Box>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route index element={<HomePage />} />
          {toolRegistry.map((tool) => {
            const ToolPage = tool.page;
            return (
              <Route
                key={tool.id}
                path={tool.path.replace(/^\//, "")}
                element={
                  <Suspense fallback={<LoadingState />}>
                    <ToolPage />
                  </Suspense>
                }
              />
            );
          })}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
