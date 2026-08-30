export type ProductSpecification = {
  label: string;
  value: string;
};

export type Product = {
  slug: string;
  title: string;
  shortDescription: string;
  description?: string;
  image: string;
  href?: string;
  specifications?: ProductSpecification[];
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
    specifications: [
      {
        label: "Capacity",
        value: "4 – 20 Persons",
      },
      {
        label: "Load Capacity",
        value: "320 – 1600 kg",
      },
      {
        label: "Speed",
        value: "1.0 – 2.5 m/s",
      },
      {
        label: "Door Type",
        value: "Automatic Centre Opening",
      },
      {
        label: "Drive System",
        value: "Traction",
      },
      {
        label: "Application",
        value: "Residential & Commercial Buildings",
      },
    ],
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
    specifications: [
    {
      label: "Capacity",
      value: "2 – 6 Persons",
    },
    {
      label: "Load Capacity",
      value: "180 – 450 kg",
    },
    {
      label: "Speed",
      value: "0.3 – 1.0 m/s",
    },
    {
      label: "Door Type",
      value: "Automatic / Manual",
    },
    {
      label: "Drive System",
      value: "Traction / Hydraulic",
    },
    {
      label: "Application",
      value: "Villas, Apartments & Private Homes",
    },
  ],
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
    specifications: [
      {
        label: "Capacity",
        value: "8 – 26 Persons",
      },
      {
        label: "Load Capacity",
        value: "630 – 2000 kg",
      },
      {
        label: "Speed",
        value: "0.5 – 1.75 m/s",
      },
      {
        label: "Cabin Design",
        value: "Stretcher & Wheelchair Friendly",
      },
      {
        label: "Door Type",
        value: "Automatic Centre Opening",
      },
      {
        label: "Application",
        value: "Hospitals & Healthcare Facilities",
      },
    ],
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
    specifications: [
  {
    label: "Load Capacity",
    value: "500 – 5000 kg",
  },
  {
    label: "Platform Type",
    value: "Heavy Duty",
  },
  {
    label: "Speed",
    value: "0.25 – 1.0 m/s",
  },
  {
    label: "Door Type",
    value: "Manual / Automatic",
  },
  {
    label: "Drive System",
    value: "Traction / Hydraulic",
  },
  {
    label: "Application",
    value: "Warehouses & Industrial Facilities",
  },
],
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
    specifications: [
      {
        label: "Capacity",
        value: "4 – 20 Persons",
      },
      {
        label: "Load Capacity",
        value: "320 – 1600 kg",
      },
      {
        label: "Speed",
        value: "1.0 – 2.0 m/s",
      },
      {
        label: "Machine Room",
        value: "Not Required",
      },
      {
        label: "Drive System",
        value: "Gearless Traction",
      },
      {
        label: "Application",
        value: "Residential & Commercial Buildings",
      },
    ],
  },
  {
    slug: "hydraulic-elevators",
    title: "Hydraulic Elevators",
    shortDescription:
      "Dependable lifting systems ideal for applications requiring smooth and controlled vertical movement.",
    description:
      "Reliable hydraulic lifting systems designed for applications requiring smooth and controlled vertical movement.",
    image: "/images/products/hydraulic-elevator.jpg",
    href: "/products/hydraulic-elevators",
    specifications: [
      {
        label: "Capacity",
        value: "2 – 20 Persons",
      },
      {
        label: "Load Capacity",
        value: "250 – 2000 kg",
      },
      {
        label: "Speed",
        value: "0.15 – 0.75 m/s",
      },
      {
        label: "Travel Height",
        value: "Low to Mid-Rise Buildings",
      },
      {
        label: "Drive System",
        value: "Hydraulic",
      },
      {
        label: "Application",
        value: "Residential, Commercial & Industrial",
      },
    ],
  },
];