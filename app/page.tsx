import Image from "next/image";

import { products } from "./data/products";
import ProductCard from "./components/ProductCard";

export default function Home() {
  return (
    <main>
      <header className="bg-black text-white p-4">
        <h1 className="text-2xl font-bold">My Store</h1>
      </header>

      <section className="bg-gray-100 p-8 text-center">
        <h2 className="text-4xl font-bold mb-2">
          {" "}
          Welcome to My CoffeeStore!{" "}
        </h2>
        <p className="text-gray-600">
          Quality Products, straight to your door.
        </p>
      </section>

      <section className="p-8 text-center">
        <h3 className="text-2xl font-bold mb-4">Products</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
