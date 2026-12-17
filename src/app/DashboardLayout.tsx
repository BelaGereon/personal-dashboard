import { useState } from "react";
import {
  AppBar,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  useMediaQuery,
} from "@mui/material";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import { Link as RouterLink, Outlet, useLocation } from "react-router-dom";
import { useTheme } from "@mui/material/styles";
import { toolRegistry } from "./toolRegistry";

const drawerWidth = 264;

const navItems = [
  {
    label: "Overview",
    path: "/",
    icon: DashboardRoundedIcon,
  },
  ...toolRegistry.map((tool) => ({
    label: tool.name,
    path: tool.path,
    icon: tool.icon,
  })),
];

interface NavigationContentProps {
  onNavigate?: () => void;
}

function NavigationContent({ onNavigate }: Readonly<NavigationContentProps>) {
  const location = useLocation();

  return (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Toolbar sx={{ minHeight: "76px !important", px: 2.5, gap: 1.5 }}>
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: 2.5,
            display: "grid",
            placeItems: "center",
            color: "primary.main",
            bgcolor: "rgba(98,245,208,0.10)",
            boxShadow: "0 0 22px rgba(98,245,208,0.13)",
          }}
        >
          <AutoAwesomeRoundedIcon fontSize="small" />
        </Box>
        <Box>
          <Typography sx={{ fontWeight: 750, letterSpacing: "-0.025em" }}>
            PERSONAL
            <Box component="span" sx={{ color: "#62F5D0" }}>
              OS
            </Box>
          </Typography>
          <Typography variant="caption" color="text.secondary">
            PRIVATE WORKSPACE
          </Typography>
        </Box>
      </Toolbar>

      <Divider />
      <Box sx={{ px: 2, pt: 3, pb: 1 }}>
        <Typography
          variant="overline"
          color="text.secondary"
          sx={{ pl: 1.5, letterSpacing: "0.13em" }}
        >
          Workspace
        </Typography>
      </Box>
      <List sx={{ px: 1.5, pt: 0, gap: 0.5, display: "grid" }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const selected =
            item.path === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(item.path);

          return (
            <ListItemButton
              key={item.path}
              component={RouterLink}
              to={item.path}
              onClick={onNavigate}
              selected={selected}
              sx={{
                borderRadius: 2.5,
                minHeight: 46,
                color: selected ? "primary.main" : "text.secondary",
                "&.Mui-selected": {
                  bgcolor: "rgba(98,245,208,0.09)",
                  boxShadow: "inset 2px 0 0 #62F5D0",
                  "&:hover": { bgcolor: "rgba(98,245,208,0.13)" },
                },
                "&:hover": { bgcolor: "rgba(255,255,255,0.035)" },
              }}
            >
              <ListItemIcon sx={{ minWidth: 38, color: "inherit" }}>
                <Icon fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                slotProps={{
                  primary: { sx: { fontSize: 14, fontWeight: 600 } },
                }}
              />
            </ListItemButton>
          );
        })}
      </List>

      <Box sx={{ flex: 1 }} />
      <Box sx={{ p: 2 }}>
        <Box
          sx={{
            border: "1px solid rgba(174,193,214,0.12)",
            bgcolor: "rgba(255,255,255,0.025)",
            borderRadius: 3,
            p: 2,
          }}
        >
          <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>
            LOCAL FIRST
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Your workspace runs on this device. Personal data stays in your browser.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

  const closeMobileNavigation = () => setMobileOpen(false);

  return (
    <Box sx={{ minHeight: "100vh", display: "flex" }}>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          display: { xs: "flex", md: "none" },
          bgcolor: "rgba(9,13,20,0.86)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            aria-label="Open navigation"
            onClick={() => setMobileOpen(true)}
            sx={{ mr: 1.5 }}
          >
            <MenuRoundedIcon />
          </IconButton>
          <Typography sx={{ fontWeight: 750 }}>
            PERSONAL
            <Box component="span" sx={{ color: "#62F5D0" }}>
              OS
            </Box>
          </Typography>
        </Toolbar>
      </AppBar>

      <Box component="nav" aria-label="Main navigation">
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", md: "block" },
            width: drawerWidth,
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
              bgcolor: "rgba(10,15,23,0.92)",
              borderRight: "1px solid rgba(174,193,214,0.10)",
            },
          }}
          open
        >
          <NavigationContent />
        </Drawer>
        <Drawer
          variant="temporary"
          open={mobileOpen && !isDesktop}
          onClose={closeMobileNavigation}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              bgcolor: "#0A0F17",
              borderRight: "1px solid rgba(174,193,214,0.10)",
            },
          }}
        >
          <NavigationContent onNavigate={closeMobileNavigation} />
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          minHeight: "100vh",
          px: { xs: 2, sm: 3, lg: 5 },
          pt: { xs: 10, md: 5 },
          pb: 5,
        }}
      >
        <Box sx={{ maxWidth: 1440, mx: "auto" }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
