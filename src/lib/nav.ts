import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  Home,
  Layers,
  Search,
  Sparkles,
  User,
  Megaphone,
  BarChart3,
  Tags,
  ShoppingBag,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export type NavSection = {
  title: string;
  items: NavItem[];
};

export const primaryNav: NavItem[] = [
  { href: "/", label: "Accueil", icon: Home },
  { href: "/tutoriels", label: "Tous les tutoriels", icon: BookOpen },
  { href: "/collections", label: "Collections", icon: Layers },
  { href: "/recherche", label: "Recherche", icon: Search },
];

export const platformNav: NavItem[] = [
  { href: "/plateformes/google-ads", label: "Google Ads", icon: Megaphone },
  { href: "/plateformes/meta-ads", label: "Meta Ads", icon: Megaphone },
  { href: "/plateformes/tiktok-ads", label: "TikTok Ads", icon: Megaphone },
  { href: "/plateformes/ga4", label: "Analytics & GA4", icon: BarChart3 },
  { href: "/plateformes/gtm-web", label: "Google Tag Manager", icon: Tags },
  { href: "/plateformes/merchant-center", label: "Merchant Center", icon: ShoppingBag },
];

export const secondaryNav: NavItem[] = [
  { href: "/glossaire", label: "Glossaire", icon: BookOpen },
  { href: "/assistant", label: "Assistant IA", icon: Sparkles },
  { href: "/mon-espace", label: "Mon espace", icon: User },
];

export const navSections: NavSection[] = [
  { title: "Bibliothèque", items: primaryNav },
  { title: "Plateformes", items: platformNav },
  { title: "Autres", items: secondaryNav },
];
