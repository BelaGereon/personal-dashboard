import {
  ArrowForwardRounded,
  BoltRounded,
  LockRounded,
  WidgetsRounded,
} from "@mui/icons-material";
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { toolRegistry } from "./toolRegistry";

export function HomePage() {
  return (
    <Stack spacing={4}>
      <Box>
        <Typography
          variant="overline"
          color="primary.main"
          sx={{ letterSpacing: "0.16em", fontWeight: 700 }}
        >
          YOUR PRIVATE WORKSPACE
        </Typography>
        <Typography
          component="h1"
          variant="h3"
          sx={{ mt: 1, maxWidth: 760, fontSize: { xs: 32, md: 44 } }}
        >
          Your personal space.
          <Box component="span" sx={{ color: "primary.main" }}>
            {" "}
            Your rules.
          </Box>
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1.5, maxWidth: 660 }}>
          A focused home for the small tools that make everyday life easier. Start with
          one useful module, then grow the workspace at your own pace.
        </Typography>
      </Box>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ p: 2.5 }}>
              <WidgetsRounded color="primary" />
              <Typography variant="h4" sx={{ mt: 2 }}>
                {toolRegistry.length.toString().padStart(2, "0")}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Registered tools
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ p: 2.5 }}>
              <LockRounded color="primary" />
              <Typography variant="h6" sx={{ mt: 2 }}>
                Local first
              </Typography>
              <Typography variant="body2" color="text.secondary">
                No account or hosted database required
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ p: 2.5 }}>
              <BoltRounded color="secondary" />
              <Typography variant="h6" sx={{ mt: 2 }}>
                Modular
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Each tool owns its own domain and functionality
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Box>
        <Stack
          direction="row"
          sx={{
            mb: 2,
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box>
            <Typography variant="h5">Your tools</Typography>
            <Typography color="text.secondary" variant="body2" sx={{ mt: 0.5 }}>
              Independent modules inside one workspace.
            </Typography>
          </Box>
          <Chip label="FOUNDATION" size="small" variant="outlined" color="primary" />
        </Stack>

        <Grid container spacing={2}>
          {toolRegistry.map((tool) => {
            const Icon = tool.icon;
            return (
              <Grid key={tool.id} size={{ xs: 12, md: 6, xl: 4 }}>
                <Card sx={{ height: "100%" }}>
                  <CardActionArea
                    component={RouterLink}
                    to={tool.path}
                    sx={{ height: "100%", p: 0.5 }}
                  >
                    <CardContent sx={{ p: 2.5 }}>
                      <Stack
                        direction="row"
                        spacing={1.5}
                        sx={{ alignItems: "center" }}
                      >
                        <Box
                          sx={{
                            display: "grid",
                            placeItems: "center",
                            width: 44,
                            height: 44,
                            borderRadius: 2.5,
                            color: "primary.main",
                            bgcolor: "rgba(98,245,208,0.10)",
                            boxShadow: "0 0 24px rgba(98,245,208,0.10)",
                          }}
                        >
                          <Icon />
                        </Box>
                        <Box sx={{ flex: 1 }}>
                          <Typography sx={{ fontWeight: 700 }}>{tool.name}</Typography>
                          <Typography variant="caption" color="success.main">
                            {tool.status === "available"
                              ? "FOUNDATION READY"
                              : "PLANNED"}
                          </Typography>
                        </Box>
                        <ArrowForwardRounded color="action" />
                      </Stack>
                      <Typography
                        color="text.secondary"
                        variant="body2"
                        sx={{ mt: 2, minHeight: 42 }}
                      >
                        {tool.description}
                      </Typography>
                      <Stack
                        direction="row"
                        spacing={0.75}
                        sx={{
                          mt: 2,
                          color: "primary.main",
                          alignItems: "center",
                        }}
                      >
                        <Typography variant="button">Open tool</Typography>
                        <ArrowForwardRounded fontSize="small" />
                      </Stack>
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Box>

      <Box
        sx={{
          border: "1px solid rgba(167,139,250,0.2)",
          borderRadius: 3,
          p: { xs: 2.5, md: 3 },
          background:
            "linear-gradient(115deg, rgba(167,139,250,0.07), rgba(98,245,208,0.035))",
        }}
      >
        <Typography variant="h6">Built to grow with you</Typography>
        <Typography color="text.secondary" variant="body2" sx={{ mt: 0.75 }}>
          New tools are added through a registry. Shared platform services stay separate
          from feature-specific business logic, so one module can evolve without
          coupling the others to it.
        </Typography>
      </Box>
    </Stack>
  );
}
