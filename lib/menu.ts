export interface MenuItem {
  id: string;
  name: string;
  price: number;
  image: string;
  featured: boolean;
}

const menuItems: MenuItem[] = [
  {
    id: "classic-smash",
    name: "Classic Smash",
    price: 12.9,
    image:
      "https://images.unsplash.com/photo-1713330801172-03f8d1c0dde7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFzaCUyMGJ1cmdlciUyMGNsb3NlJTIwdXB8ZW58MXx8fHwxNzY5NjAzNzA1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    featured: true,
  },
  {
    id: "bacon-supreme",
    name: "Bacon Supreme",
    price: 15.9,
    image:
      "https://images.unsplash.com/photo-1619810816144-223f5b027aea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWNvbiUyMGNoZWVzZWJ1cmdlciUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzY5NjAzNzA1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    featured: true,
  },
  {
    id: "double-nation",
    name: "Double Nation",
    price: 18.9,
    image:
      "https://images.unsplash.com/photo-1734773343286-99e5068b175b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2ljJTIwYnVyZ2VyJTIwZm9vZHxlbnwxfHx8fDE3Njk2MDM3NDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    featured: true,
  },
];

export async function getFeaturedMenuItems(): Promise<MenuItem[]> {
  return menuItems.filter((item) => item.featured);
}

export async function getAllMenuItems(): Promise<MenuItem[]> {
  return menuItems;
}
