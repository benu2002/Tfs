import { NavItem, ServiceItem, StatItem } from "./types";
import { Users, Truck, Building2, HardHat, ShieldCheck, Clock, CheckCircle } from "lucide-react";

export const COMPANY_NAME = "Trending Facility Services";
export const COMPANY_PHONE = "+91 93802 48058"; // From visiting card
export const COMPANY_PHONE_ALT = "+91 97430 04220"; // From visiting card
export const COMPANY_EMAIL = "trendingfacilityservices@gmail.com";
export const COMPANY_ADDRESS = "Bangalore, India";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Compliance", path: "/compliance" },
  { label: "Contact", path: "/contact" },
];

export const SERVICES: ServiceItem[] = [
  {
    title: "Warehouse Manpower",
    description: "Skilled pickers, packers, loaders, and inventory managers for high-volume operations.",
    icon: Users,
  },
  {
    title: "Logistics & Last-Mile",
    description: "Reliable delivery partners and logistics support staff for seamless supply chain execution.",
    icon: Truck,
  },
  {
    title: "Facility Management",
    description: "Housekeeping, security, and maintenance staff to keep your infrastructure running smoothly.",
    icon: Building2,
  },
  {
    title: "Bulk Deployment",
    description: "Rapid deployment of 50-500+ workers for seasonal peaks and new hub launches.",
    icon: HardHat,
  },
];

export const STATS: StatItem[] = [
  { value: "1000+", label: "Active Workers" },
  { value: "6+", label: "Enterprise Clients" },
  { value: "100%", label: "Compliance Adherence" },
  { value: "24/7", label: "Operational Support" },
];

export const CLIENTS = [
  "Amazon",
  "Flipkart",
  "Swiggy",
  "Zepto",
  "Blinkit",
  "Ecom Express",
  "Reliance",
  "XpressBees"
];
