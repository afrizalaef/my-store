// Connection for the ProductCard component in a Next.js application.
// Component takes in two props: `name` (a string representing the product name) and `price` (a number representing the product price).
// Renders a styled card displaying the product name and formatted price in IDR.

import Link from "next/link";

export default function ProductCard({ id, name, price }: { id: number; name: string; price: number }) {
  return (
    <Link
      href={`/products/${id}`}
      className="bg-white border p-4 h-40 flex flex-col items-center justify-center hover:shadow-lg"
    >
      <p className="font-bold">{name}</p>
      <p className="text-gray-500">Rp {price.toLocaleString("id-ID")}</p>
    </Link>
  );
}