export type Project = {
  title: string;
  category: string;
  location: string;
  image: string;
};

export const featuredProjects: Project[] = [
  {
    title: "Residential Elevator Installation",
    category: "Residential",
    location: "Modern Apartment Project",
    image: "/images/projects/residential-project.jpg",
  },
  {
    title: "Commercial Building Elevator",
    category: "Commercial",
    location: "Office & Business Complex",
    image: "/images/projects/commercial-project.jpg",
  },
  {
    title: "Hospital Mobility Solution",
    category: "Healthcare",
    location: "Hospital Infrastructure Project",
    image: "/images/projects/hospital-project.jpg",
  },
  {
    title: "Industrial Goods Elevator",
    category: "Industrial",
    location: "Warehouse & Manufacturing Facility",
    image: "/images/projects/industrial-project.jpg",
  },
];