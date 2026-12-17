import { lazy, type ComponentType, type LazyExoticComponent } from "react";
import RestaurantRoundedIcon from "@mui/icons-material/RestaurantRounded";

export interface DashboardTool {
  id: string;
  name: string;
  description: string;
  path: string;
  icon: typeof RestaurantRoundedIcon;
  status: "available" | "planned";
  page: LazyExoticComponent<ComponentType>;
}

export const toolRegistry: DashboardTool[] = [
  {
    id: "nutrition",
    name: "Nutrition",
    description: "Calculate daily energy needs and build macro targets.",
    path: "/nutrition",
    icon: RestaurantRoundedIcon,
    status: "available",
    page: lazy(() => import("../features/nutrition")),
  },
];
