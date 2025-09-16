export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  thumbnail: string;
}
export const products: Product[] = [
  {
    id: 1,
    name: "Snake Plant",
    price: 15,
    category: "Indoor",
    thumbnail: "https://picsum.photos/seed/snakeplant/150/150",
  },
  {
    id: 2,
    name: "Spider Plant",
    price: 12,
    category: "Indoor",
    thumbnail: "https://picsum.photos/seed/spiderplant/150/150",
  },
  {
    id: 3,
    name: "Aloe Vera",
    price: 10,
    category: "Medicinal",
    thumbnail: "https://picsum.photos/seed/aloevera/150/150",
  },
  {
    id: 4,
    name: "Tulsi",
    price: 8,
    category: "Medicinal",
    thumbnail: "https://picsum.photos/seed/tulsi/150/150",
  },
  {
    id: 5,
    name: "Rose Plant",
    price: 20,
    category: "Flowering",
    thumbnail: "https://picsum.photos/seed/roseplant/150/150",
  },
  {
    id: 6,
    name: "Jasmine",
    price: 18,
    category: "Flowering",
    thumbnail: "https://picsum.photos/seed/jasmine/150/150",
  },
];