import React, { useState } from "react";

export default function Maria() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [activeMega, setActiveMega] = useState(null);

  const categories = [
    {
      key: "newin",
      label: "New In",
      sections: [
        {
          title: "Stitched",
          img: "https://www.mariab.pk/cdn/shop/collections/Drop-down_ee2ba4a0-ac35-4987-9bc5-2c324ff62e44_500x.jpg?v=1760613641",
        },
        {
          title: "M.Prints",
          img: "https://www.mariab.pk/cdn/shop/collections/Drop-down_ee2ba4a0-ac35-4987-9bc5-2c324ff62e44_500x.jpg?v=1760613641",
        },
        {
          title: "M.Statement",
          img: "https://www.mariab.pk/cdn/shop/collections/RTW_THUMBNAIL_500X500_ce464d65-a334-41af-bc32-9b38985da92d_500x.jpg?v=1752478708",
        },
        {
          title: "Luxury Pret",
          img: "https://www.mariab.pk/cdn/shop/collections/RTW_THUMBNAIL_500X500_ce464d65-a334-41af-bc32-9b38985da92d_500x.jpg?v=1752478708",
        },
      ],
    },
    {
      key: "unstitched",
      label: "Unstitched",
      sections: [
        { title: "M. Prints", img: "https://picsum.photos/seed/un1/300/200" },
        { title: "Lawn", img: "https://picsum.photos/seed/un2/300/200" },
        { title: "Pret", img: "https://picsum.photos/seed/un3/300/200" },
      ],
    },
    {
      key: "ready",
      label: "Ready to Wear",
      sections: [
        {
          title: "Pret",
          img: "https://www.mariab.pk/cdn/shop/collections/RTW_THUMBNAIL_500X500_ce464d65-a334-41af-bc32-9b38985da92d_500x.jpg?v=1752478708",
        },
        {
          title: "Occasionwear",
          img: "https://www.mariab.pk/cdn/shop/collections/Thumbnail_Dropdown_ba008957-da7a-4fd3-974c-680a1994e69e_500x.jpg?v=1759497053",
        },
      ],
    },
    {
      key: "kids",
      label: "Kids",
      sections: [
        {
          title: "Kids Wear",
          img: "https://www.mariab.pk/cdn/shop/collections/Kids_500x.jpg?v=1758024495",
        },
      ],
    },
    {
      key: "mens",
      label: "Menswear",
      sections: [
        {
          title: "Menswear",
          img: "https://www.mariab.pk/cdn/shop/collections/MENS_THUMBNAIL_500X500_e45c4522-012f-493a-bc10-e03226a1e3b1_500x.jpg?v=1741337729",
        },
      ],
    },
    {
      key: "jewelry",
      label: "Jewelry",
      sections: [
        {
          title: "Jewelry",
          img: "https://www.mariab.pk/cdn/shop/collections/JEWELRY_THUMBNAIL_500X500_d2afd725-b559-464d-86e9-f1e618ebef35_500x.jpg?v=1757510809",
        },
      ],
    },
    {
      key: "access",
      label: "Accessories",
      sections: [
        {
          title: "Bags & More",
          img: "https://www.mariab.pk/cdn/shop/collections/ACCESSORIES_THUMBNAIL_500X500_a78d4085-b374-420c-acd8-0ec721d92ec4_500x.jpg?v=1746256867",
        },
      ],
    },
    {
      key: "perfumes",
      label: "Perfumes",
      sections: [
        {
          title: "Fragrances",
          img: "https://www.mariab.pk/cdn/shop/files/Sonnet-02_720x.jpg?v=1754571716",
        },
      ],
    },
    {
      key: "brides",
      label: "Maria B Brides",
      sections: [
        {
          title: "Bridal",
          img: "https://www.mariab.pk/cdn/shop/collections/WEDDING_WEAR_THUMBNAIL_500X500_cd8b6862-41ca-46d4-86bc-87bc77b4a9f1_500x.jpg?v=1760342684",
        },
      ],
    },
  ];

  const products = [
    {
      id: 1,
      title: "M.Prints Lawn",
      price: 49.99,
      img: "https://www.mariab.pk/cdn/shop/files/D-2Closeup_D_98094b15-c89c-48b2-a958-10507a94303d_720x.jpg?v=1747037487",
    },
    {
      id: 2,
      title: "Luxury Pret Kurta",
      price: 89.5,
      img: "https://www.mariab.pk/cdn/shop/files/DWW24102R1BlackCloseup_G_720x.jpg?v=1759994200",
    },
    {
      id: 3,
      title: "Kids Floral Set",
      price: 29.99,
      img: "https://www.mariab.pk/cdn/shop/files/MkdW2510Front_B_720x.jpg?v=1758972522",
    },
    {
      id: 4,
      title: "Signature Jewelry Piece",
      price: 129.0,
      img: "https://www.mariab.pk/cdn/shop/products/jsd-025-white_rhodiumb_720x.jpg?v=1672337135",
    },
  ];

  function addToCart(product) {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  }

  function removeFromCart(productId) {
    setCart((prev) => prev.filter((p) => p.id !== productId));
  }

  function changeQty(productId, qty) {
    if (qty < 1) return;
    setCart((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, qty } : p))
    );
  }

  const subtotal = cart.reduce((s, p) => s + p.price * p.qty, 0);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {" "}
      {/* NAVBAR */}{" "}
      <header className="bg-white shadow sticky top-0 z-40">
        {" "}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {" "}
          <div className="flex justify-between items-center h-20">
            {" "}
            <div className="flex items-center gap-4">
              {" "}
              <div className="text-2xl font-bold">MARIA.B</div>{" "}
              <div className="text-sm text-gray-500 border px-2 py-1 rounded">
                M.BASICS
              </div>{" "}
            </div>
            <nav className="hidden md:flex items-center gap-6">
              {categories.map((cat) => (
                <div
                  key={cat.key}
                  className="relative"
                  onMouseEnter={() => setActiveMega(cat.key)}
                  onMouseLeave={() => setActiveMega(null)}
                >
                  <button className="uppercase text-sm tracking-wide hover:text-gray-700">
                    {cat.label}
                  </button>

                  {/* Mega dropdown */}
                  {activeMega === cat.key && (
                    <div className="absolute left-0 mt-3 w-96 bg-white shadow-lg border rounded p-4 grid grid-cols-2 gap-4">
                      {cat.sections.map((s, idx) => (
                        <a
                          key={idx}
                          href="#"
                          className="flex flex-col gap-2 hover:opacity-90"
                        >
                          <img
                            src={s.img}
                            alt={s.title}
                            className="w-full h-28 object-cover rounded"
                          />
                          <div className="text-sm font-medium">{s.title}</div>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
            {/* Icons */}
            <div className="flex items-center gap-4">
              <button className="hidden md:block p-2 rounded hover:bg-gray-100">
                🔍
              </button>
              <button className="p-2 rounded hover:bg-gray-100">🤍</button>
              <button
                className="p-2 rounded hover:bg-gray-100 relative"
                onClick={() => setCartOpen(true)}
                aria-label="Open cart"
              >
                🛒
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full px-1.5">
                    {cart.reduce((s, p) => s + p.qty, 0)}
                  </span>
                )}
              </button>

              {/* Mobile menu button */}
              <div className="md:hidden">
                <MobileMenu
                  categories={categories}
                  setActiveMega={setActiveMega}
                  setCartOpen={setCartOpen}
                />
              </div>
            </div>
          </div>
        </div>
      </header>
      {/* HERO */}
      <main>
        <section
          className="bg-cover bg-center"
          style={{
            backgroundImage:
              "https://www.mariab.pk/cdn/shop/files/M.Prints_Web_Banner_9d2d1a81-3c1c-44f7-8621-c7a56b70882e.jpg?v=1760614290",
          }}
        >
          <div className="bg-black bg-opacity-30">
            <div className="max-w-7xl mx-auto px-4 py-28 text-white">
              <h1 className="text-4xl md:text-6xl font-extrabold">M.PRINTS</h1>
              <p className="mt-4 text-lg md:text-2xl">
                Unstitched Fall Edition — LIVE NOW
              </p>
              <button className="mt-6 px-6 py-3 bg-white text-black rounded font-medium">
                Shop Now
              </button>
            </div>
          </div>
        </section>

        {/* PRODUCTS */}
        <section className="max-w-7xl mx-auto px-4 py-12">
          <h2 className="text-2xl font-semibold mb-6">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded shadow-sm overflow-hidden"
              >
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-56 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-medium">{p.title}</h3>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="text-lg font-semibold">
                      ${p.price.toFixed(2)}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => addToCart(p)}
                        className="px-3 py-1 border rounded hover:bg-gray-50 text-sm"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      {/* CART MODAL */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black opacity-40"
            onClick={() => setCartOpen(false)}
          ></div>

          <div className="relative bg-white rounded-lg max-w-2xl w-full mx-4 p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">Your Cart</h3>
              <button
                onClick={() => setCartOpen(false)}
                className="text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="mt-4">
              {cart.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  Your cart is empty.
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center gap-4">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="w-20 h-20 object-cover rounded"
                      />
                      <div className="flex-1">
                        <div className="font-medium">{item.title}</div>
                        <div className="text-sm text-gray-500">
                          ${item.price.toFixed(2)}
                        </div>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            className="px-2 py-1 border rounded"
                            onClick={() => changeQty(item.id, item.qty - 1)}
                          >
                            -
                          </button>
                          <div className="px-3">{item.qty}</div>
                          <button
                            className="px-2 py-1 border rounded"
                            onClick={() => changeQty(item.id, item.qty + 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div>
                        <button
                          className="text-red-600 text-sm"
                          onClick={() => removeFromCart(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}

                  <div className="pt-4 border-t flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-500">Subtotal</div>
                      <div className="text-lg font-semibold">
                        ${subtotal.toFixed(2)}
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button
                        className="px-4 py-2 border rounded"
                        onClick={() => setCartOpen(false)}
                      >
                        Continue Shopping
                      </button>
                      <button className="px-4 py-2 bg-black text-white rounded">
                        Checkout
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
}

function MobileMenu({ categories, setActiveMega, setCartOpen }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      {" "}
      <button onClick={() => setOpen((s) => !s)} className="p-2 border rounded">
        ☰
      </button>{" "}
      {open && (
        <div className="absolute top-16 right-4 bg-white shadow p-4 w-64 rounded">
          {" "}
          <div className="flex flex-col gap-3">
            {" "}
            {categories.map((c) => (
              <button
                key={c.key}
                className="text-left"
                onClick={() => {
                  setActiveMega(c.key);
                  setOpen(false);
                }}
              >
                {" "}
                {c.label}{" "}
              </button>
            ))}{" "}
            <button
              className="mt-2 text-left"
              onClick={() => setCartOpen(true)}
            >
              Open Cart
            </button>{" "}
          </div>{" "}
        </div>
      )}{" "}
    </div>
  );
}

function Footer() {
  return (
    <footer className="mt-12 bg-white border-t">
      {" "}
      <div className="max-w-7xl mx-auto px-4 py-8 text-sm text-gray-600">
        © {new Date().getFullYear()} Maria.B clone — built with ❤
      </div>{" "}
    </footer>
  );
}
