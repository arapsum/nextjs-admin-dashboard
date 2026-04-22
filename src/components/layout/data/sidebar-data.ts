import {
  AudioWaveform,
  BadgeDollarSign,
  Bell,
  Command,
  GalleryVerticalEnd,
  HelpCircle,
  LayoutDashboard,
  Monitor,
  Package2,
  Palette,
  Settings,
  StoreIcon,
  UserCog,
  Users2Icon,
  UsersIcon,
  Wrench,
} from "lucide-react";
import type { SidebarData } from "../types";

export const sidebarData: SidebarData = {
  user: {
    name: "Kipruto Korir",
    email: "Korir@gmail.com",
    avatar: "https://www.github.com/shadcn.png",
  },
  teams: [
    {
      name: "Kaylans Cyber",
      logo: Command,
      plan: "Commerce",
    },
    {
      name: "Korir Fashion",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Motors",
      logo: AudioWaveform,
      plan: "Startup",
    },
  ],
  navGroups: [
    {
      title: "General",
      items: [
        {
          title: "Home",
          url: "/",
          icon: LayoutDashboard,
        },
        {
          title: "Products",
          icon: Package2,
          items: [
            {
              title: "Catalogue",
              url: "/products",
            },
            {
              title: "Add",
              url: "/products/add",
            },
          ],
        },
        {
          title: "Sales",
          icon: Package2,
          items: [
            {
              title: "Orders",
              url: "#orders",
            },
            {
              title: "Subscriptions",
              url: "#subscriptions",
            },
          ],
        },
        {
          title: "Customers",
          url: "#customers",
          icon: UsersIcon,
        },
        {
          title: "Storefront",
          url: "#",
          icon: StoreIcon,
        },
        {
          title: "Finance",
          url: "#finance",
          icon: BadgeDollarSign,
        },
        {
          title: "Staff",
          url: "#staff",
          icon: Users2Icon,
        },
      ],
    },
    {
      title: "Other",
      items: [
        {
          title: "Settings",
          icon: Settings,
          items: [
            {
              title: "Profile",
              url: "/settings",
              icon: UserCog,
            },
            {
              title: "Account",
              url: "/settings/account",
              icon: Wrench,
            },
            {
              title: "Appearance",
              url: "/settings/appearance",
              icon: Palette,
            },
            {
              title: "Notifications",
              url: "/settings/notifications",
              icon: Bell,
            },
            {
              title: "Display",
              url: "/settings/display",
              icon: Monitor,
            },
          ],
        },
        {
          title: "Help Center",
          url: "/help-center",
          icon: HelpCircle,
        },
      ],
    },
  ],
};
