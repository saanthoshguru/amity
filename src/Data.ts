export const heroImage =
  "https://images.pexels.com/photos/13752348/pexels-photo-13752348.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600";
export const architectImage =
  "https://images.pexels.com/photos/7937367/pexels-photo-7937367.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";
export const interiorImage =
  "https://images.pexels.com/photos/8089172/pexels-photo-8089172.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";

export const AMITY_LOGO = "/image.png";
export const SKC_LOGO = "/skc.jpeg";
const image_1 = "/1st image.png";
const image_2 = "/2nd image.png";
const image_3 = "/3rd image.png";
const image_4 = "/4th image.png";

export const navItems = [
  { label: "Partnership", href: "#partners" },
  { label: "Our work", href: "#work" },
  { label: "How it works", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export type Project = {
  name: string;
  location: string;
  type: string;
  by: string;
  image: string;
};

export const projects: Project[] = [
  { name: "The Willow Residence", location: "Guduvenchery, Chennai", type: "Custom Residence", by: "SKC Homes", image: image_1 },
  { name: "Aster Courtyard House", location: "Guduvenchery, Chennai", type: "Turnkey Build", by: "Amity Homes", image: image_2 },
  { name: "The Grove Villa", location: "Guduvenchery, Chennai", type: "Modern Villa", by: "SKC & Amity", image: image_3 },
  { name: "The Signature Home", location: "Perumattunallur, Chennai", type: "Luxury Residence", by: "SKC & Amity", image: image_4 },
];

export const projectFilters = ["All", "SKC Homes", "Amity Homes", "SKC & Amity"] as const;

export const stats = [
  { value: 70, suffix: "+", label: "Homes handed over" },
  { value: 200, suffix: "+", label: "Happy clients" },
  { value: 20, suffix: "+", label: "Years crafting spaces" },
];

export const marqueeItems = [
  "Custom homes", "Turnkey builds", "Renovations", "Villas", "Interiors", "Approvals", "Handover",
];

export const interests = ["New home", "Villa", "Renovation", "Interiors"];