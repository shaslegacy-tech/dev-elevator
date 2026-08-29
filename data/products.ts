export type Product = {
  slug: string;
  title: string;
  shortDescription: string;
  description?: string;
  image: string;
  href?: string;
};

export const featuredProducts: Product[] = [
  {
    slug: "passenger-elevators",
    title: "Passenger Elevators",
    shortDescription:
      "Safe, smooth and efficient elevator solutions designed for residential and commercial buildings.",
    description:
      "Comfortable, reliable and efficient elevator solutions designed for residential and commercial buildings.",
    image: "/images/products/passenger-elevator.jpeg",
    href: "/products/passenger-elevators",
  },
  {
    slug: "home-elevators",
    title: "Home Elevators",
    shortDescription:
      "Comfortable and stylish mobility solutions designed to blend seamlessly into modern homes.",
    description:
      "Modern and space-efficient mobility solutions designed for villas, apartments and private homes.",
    image: "/images/products/home-elevator.jpg",
    href: "/products/home-elevators",

  },
  {
    slug: "hospital-elevators",
    title: "Hospital Elevators",
    shortDescription:
      "Reliable and spacious elevator solutions designed for patients, staff and medical equipment.",
    description:
      "Safe, spacious and dependable elevators designed to support patients, staff and medical equipment.",
    image: "/images/products/hospital-elevator.png",
    href: "/products/hospital-elevators",
  },
  {
    slug: "goods-elevators",
    title: "Goods Elevators",
    shortDescription:
      "Robust lifting solutions engineered for safe and efficient movement of goods and materials.",
    description:
      "Robust lifting solutions designed for the safe and efficient movement of heavy goods and materials.",
    image: "/images/products/goods-elevator.jpg",
    href: "/products/goods-elevators",
  },
  {
    slug: "mrl-elevators",
    title: "MRL Elevators",
    shortDescription:
      "Machine room-less elevator systems offering efficient performance and optimized building space.",
    description:
      "Efficient machine-room-less elevator systems that maximize building space and modern performance.",
    image: "/images/products/mrl-elevator.jpg",
    href: "/products/mrl-elevators",
  },
  {
    slug: "hydraulic-elevators",
    title: "Hydraulic Elevators",
    shortDescription:
      "Dependable lifting systems ideal for applications requiring smooth and controlled vertical movement.",
    image: "/images/products/hydraulic-elevator.jpg",
  },
];