import { useEffect, useState } from "react";

const products = [
  {
    full: "/images/image-product-1.jpg",
    thumbnail: "/images/image-product-1-thumbnail.jpg",
    alt: "White and tan sneakers, viewed from the side",
  },
  {
    full: "/images/image-product-2.jpg",
    thumbnail: "/images/image-product-2-thumbnail.jpg",
    alt: "White and tan sneakers with their box",
  },
  {
    full: "/images/image-product-3.jpg",
    thumbnail: "/images/image-product-3-thumbnail.jpg",
    alt: "White and tan sneakers from above",
  },
  {
    full: "/images/image-product-4.jpg",
    thumbnail: "/images/image-product-4-thumbnail.jpg",
    alt: "White and tan sneakers viewed from the back",
  },
];

function CartIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="22"
      height="20"
      viewBox="0 0 22 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 1h2l2.4 11.4a2 2 0 0 0 2 1.6h9.9a2 2 0 0 0 2-1.6L21 5H4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="18" r="1.3" fill="currentColor" />
      <circle cx="17" cy="18" r="1.3" fill="currentColor" />
    </svg>
  );
}

function ArrowIcon({ direction }: { direction: "previous" | "next" }) {
  return (
    <svg
      width="12"
      height="18"
      viewBox="0 0 12 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={direction === "previous" ? "M10 1 2 9l8 8" : "m2 1 8 8-8 8"}
        stroke="currentColor"
        strokeWidth="3"
      />
    </svg>
  );
}

function App() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(0);
  const [cartQuantity, setCartQuantity] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const changeImage = (direction: -1 | 1) => {
    setSelectedImage((current) => (current + direction + products.length) % products.length);
  };

  useEffect(() => {
    if (!isLightboxOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsLightboxOpen(false);
      if (event.key === "ArrowLeft") changeImage(-1);
      if (event.key === "ArrowRight") changeImage(1);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isLightboxOpen]);

  const addToCart = () => {
    if (quantity > 0) {
      setCartQuantity((current) => current + quantity);
      setQuantity(0);
    }
  };

  const currentProduct = products[selectedImage];

  return (
    <div className="app-shell">
      <header className="site-header">
        <button
          className="icon-button menu-button"
          type="button"
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <img
            src={isMenuOpen ? "/images/icon-close.svg" : "/images/icon-menu.svg"}
            alt=""
          />
        </button>
        <a className="brand" href="#" aria-label="Sneakers home">
          sneakers
        </a>

        <nav className={isMenuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          {["Collections", "Men", "Women", "About", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)}>
              {item}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="cart-control">
            <button
              className="icon-button cart-button"
              type="button"
              aria-label={`Shopping cart${cartQuantity ? `, ${cartQuantity} items` : ""}`}
              aria-expanded={isCartOpen}
              onClick={() => setIsCartOpen((open) => !open)}
            >
              <CartIcon />
              {cartQuantity > 0 && <span className="cart-count">{cartQuantity}</span>}
            </button>

            {isCartOpen && (
              <section className="cart-popover" aria-label="Shopping cart">
                <h2>Your cart</h2>
                {cartQuantity === 0 ? (
                  <p className="empty-cart">Your cart is empty.</p>
                ) : (
                  <div className="cart-content">
                    <img
                      className="cart-thumbnail"
                      src={products[0].thumbnail}
                      alt=""
                    />
                    <div className="cart-description">
                      <p>Fall Limited Edition Sneakers</p>
                      <span>
                        $125.00 × {cartQuantity}{" "}
                        <strong>${(125 * cartQuantity).toFixed(2)}</strong>
                      </span>
                    </div>
                    <button
                      className="icon-button delete-button"
                      type="button"
                      aria-label="Remove sneakers from cart"
                      onClick={() => setCartQuantity(0)}
                    >
                      <img src="/images/icon-delete.svg" alt="" />
                    </button>
                    <button
                      className="checkout-button"
                      type="button"
                      onClick={() => setIsCartOpen(false)}
                    >
                      Checkout
                    </button>
                  </div>
                )}
              </section>
            )}
          </div>
          <img className="avatar" src="/images/image-avatar.png" alt="Your profile" />
        </div>
      </header>

      <main className="product-layout">
        <section className="gallery" aria-label="Product images">
          <div className="main-image-wrap">
            <button
              className="main-image-button"
              type="button"
              aria-label="Open product image gallery"
              onClick={() => setIsLightboxOpen(true)}
            >
              <img className="main-image" src={currentProduct.full} alt={currentProduct.alt} />
            </button>
            <div className="mobile-image-controls">
              <button
                className="gallery-arrow"
                type="button"
                aria-label="Previous image"
                onClick={() => changeImage(-1)}
              >
                <ArrowIcon direction="previous" />
              </button>
              <button
                className="gallery-arrow"
                type="button"
                aria-label="Next image"
                onClick={() => changeImage(1)}
              >
                <ArrowIcon direction="next" />
              </button>
            </div>
          </div>
          <div className="thumbnail-list" aria-label="Choose a product image">
            {products.map((product, index) => (
              <button
                className={`thumbnail-button${selectedImage === index ? " is-selected" : ""}`}
                key={product.thumbnail}
                type="button"
                aria-label={`Show image ${index + 1}`}
                aria-pressed={selectedImage === index}
                onClick={() => setSelectedImage(index)}
              >
                <img src={product.thumbnail} alt="" />
              </button>
            ))}
          </div>
        </section>

        <section className="product-info" aria-labelledby="product-title">
          <p className="eyebrow">Sneaker Company</p>
          <h1 id="product-title">Fall Limited Edition Sneakers</h1>
          <p className="product-description">
            These low-profile sneakers are your perfect casual wear companion.
            Featuring a durable rubber outer sole, they’ll withstand everything
            the weather can offer.
          </p>

          <div className="price-block">
            <div className="current-price">
              <span className="price">$125.00</span>
              <span className="discount">50%</span>
            </div>
            <span className="original-price">$250.00</span>
          </div>

          <div className="purchase-actions">
            <div className="quantity-control" aria-label="Quantity">
              <button
                className="quantity-button"
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((current) => Math.max(0, current - 1))}
              >
                <img src="/images/icon-minus.svg" alt="" />
              </button>
              <span aria-live="polite">{quantity}</span>
              <button
                className="quantity-button"
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((current) => current + 1)}
              >
                <img src="/images/icon-plus.svg" alt="" />
              </button>
            </div>
            <button className="add-to-cart-button" type="button" onClick={addToCart}>
              <CartIcon />
              <span>Add to cart</span>
            </button>
          </div>
        </section>
      </main>

      {isLightboxOpen && (
        <div
          className="lightbox"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsLightboxOpen(false);
          }}
        >
          <div className="lightbox-content" role="dialog" aria-modal="true" aria-label="Product image gallery">
            <button
              className="lightbox-close icon-button"
              type="button"
              aria-label="Close gallery"
              onClick={() => setIsLightboxOpen(false)}
            >
              <img src="/images/icon-close.svg" alt="" />
            </button>
            <div className="lightbox-image-wrap">
              <img className="lightbox-image" src={currentProduct.full} alt={currentProduct.alt} />
              <button
                className="gallery-arrow lightbox-arrow lightbox-previous"
                type="button"
                aria-label="Previous image"
                onClick={() => changeImage(-1)}
              >
                <ArrowIcon direction="previous" />
              </button>
              <button
                className="gallery-arrow lightbox-arrow lightbox-next"
                type="button"
                aria-label="Next image"
                onClick={() => changeImage(1)}
              >
                <ArrowIcon direction="next" />
              </button>
            </div>
            <div className="thumbnail-list lightbox-thumbnails" aria-label="Choose a product image">
              {products.map((product, index) => (
                <button
                  className={`thumbnail-button${selectedImage === index ? " is-selected" : ""}`}
                  key={product.thumbnail}
                  type="button"
                  aria-label={`Show image ${index + 1}`}
                  aria-pressed={selectedImage === index}
                  onClick={() => setSelectedImage(index)}
                >
                  <img src={product.thumbnail} alt="" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
