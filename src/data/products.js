const products = [
  {
    id: 1,
    name: "Men Casual Shirt",
    price: 799,
    description: "Comfortable cotton casual shirt.",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"
  },
  {
    id: 2,
    name: "Slim Fit Jeans",
    price: 1199,
    description: "Stylish denim jeans.",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d"
  },
  {
    id: 3,
    name: "Printed T-Shirt",
    price: 499,
    description: "Trendy printed t-shirt.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
  },
  {
    id: 4,
    name: "Formal Shirt",
    price: 999,
    description: "Perfect for office wear.",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10"
  },
  {
    id: 5,
    name: "Hoodie",
    price: 1299,
    description: "Warm winter hoodie.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7"
  }
];

export function getProducts() {
  return products;
}