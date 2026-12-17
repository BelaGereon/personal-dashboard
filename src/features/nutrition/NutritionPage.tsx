import { Box, Card, CardContent, Chip, Stack, Typography } from "@mui/material";
import CalculateRoundedIcon from "@mui/icons-material/CalculateRounded";
import ScienceRoundedIcon from "@mui/icons-material/ScienceRounded";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";

const nextSteps = [
  {
    title: "Calculation domain",
    description:
      "Pure TypeScript functions for BMR, TDEE, calorie targets and macro distribution, developed test-first.",
    icon: CalculateRoundedIcon,
  },
  {
    title: "Evidence-aware inputs",
    description:
      "Explicit units, validated ranges, transparent assumptions and clear messaging that estimates are not measurements.",
    icon: ScienceRoundedIcon,
  },
  {
    title: "Local profiles",
    description:
      "Versioned browser storage, named diet profiles, and a user-controlled JSON backup and restore flow.",
    icon: StorageRoundedIcon,
  },
];

export default function NutritionPage() {
  return (
    <Stack spacing={3}>
      <Box>
        <Chip
          label="FEATURE MODULE 01"
          color="primary"
          variant="outlined"
          size="small"
        />
        <Typography variant="h3" sx={{ mt: 2 }}>
          Nutrition
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1, maxWidth: 720 }}>
          A personal calculator for daily energy needs and macronutrient targets. The
          dashboard shell is connected; the calculation engine is the next development
          milestone.
        </Typography>
      </Box>

      <Card>
        <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
          <Stack spacing={1.5}>
            <Typography
              variant="overline"
              color="primary.main"
              sx={{ fontWeight: 700 }}
            >
              CURRENT MILESTONE
            </Typography>
            <Typography variant="h5">The module boundary is in place</Typography>
            <Typography color="text.secondary">
              This page is intentionally a shell, not a calculator with unfinished maths
              hidden inside the UI. The next step is to specify and test the calculation
              rules independently before building the form.
            </Typography>
          </Stack>
        </CardContent>
      </Card>

      <Box>
        <Typography variant="h5" sx={{ mb: 2 }}>
          Planned components
        </Typography>
        <Stack spacing={1.5}>
          {nextSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card key={step.title}>
                <CardContent sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
                  <Box
                    sx={{
                      p: 1.25,
                      display: "grid",
                      placeItems: "center",
                      borderRadius: 2,
                      color: index === 1 ? "secondary.main" : "primary.main",
                      bgcolor:
                        index === 1
                          ? "rgba(167,139,250,0.10)"
                          : "rgba(98,245,208,0.10)",
                    }}
                  >
                    <Icon />
                  </Box>
                  <Box>
                    <Typography sx={{ fontWeight: 700 }}>{step.title}</Typography>
                    <Typography color="text.secondary" variant="body2" sx={{ mt: 0.5 }}>
                      {step.description}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      </Box>
    </Stack>
  );
}
