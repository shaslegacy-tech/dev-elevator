export type Product = {
  slug: string;
  title: string;
  shortDescription: string;
  image: string;
};

export const featuredProducts: Product[] = [
  {
    slug: "passenger-elevators",
    title: "Passenger Elevators",
    shortDescription:
      "Safe, smooth and efficient elevator solutions designed for residential and commercial buildings.",
    image: "/images/products/passenger-elevator.jpeg",
  },
  {
    slug: "home-elevators",
    title: "Home Elevators",
    shortDescription:
      "Comfortable and stylish mobility solutions designed to blend seamlessly into modern homes.",
    image: "/images/products/home-elevator.jpg",
  },
  {
    slug: "hospital-elevators",
    title: "Hospital Elevators",
    shortDescription:
      "Reliable and spacious elevator solutions designed for patients, staff and medical equipment.",
    image: "/images/products/hospital-elevator.png",
  },
  {
    slug: "goods-elevators",
    title: "Goods Elevators",
    shortDescription:
      "Robust lifting solutions engineered for safe and efficient movement of goods and materials.",
    image: "/images/products/goods-elevator.jpg",
  },
  {
    slug: "mrl-elevators",
    title: "MRL Elevators",
    shortDescription:
      "Machine room-less elevator systems offering efficient performance and optimized building space.",
    image: "/images/products/mrl-elevator.jpg",
  },
  {
    slug: "hydraulic-elevators",
    title: "Hydraulic Elevators",
    shortDescription:
      "Dependable lifting systems ideal for applications requiring smooth and controlled vertical movement.",
    image: "/images/products/hydraulic-elevator.jpg",
  },
];