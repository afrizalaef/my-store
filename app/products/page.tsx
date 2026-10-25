import Link from "next/link";
import { products } from "../../data/products";

export default async function ProductDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <p className="p-8">Product not found.</p>;
  }

  return (
    <main className="p-8">
      <Link href="/" className="text-blue-600 hover:underline">
        ← Back to store
      </Link>
      <h1 className="text-4xl font-bold mt-4">{product.name}</h1>
      <p className="text-2xl text-gray-600 mt-2">
        Rp {product.price.toLocaleString("id-ID")}
      </p>
    </main>
  );
}
