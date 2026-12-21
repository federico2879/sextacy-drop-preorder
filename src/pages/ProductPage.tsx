import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { getProduct, reMerchTransform, formatPrice } from "@/data/products";
import { useCart } from "@/context/CartContext";
import CartIcon from "@/components/CartIcon";
import { PREORDER_ENABLED } from "@/lib/preorder";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";

const ProductPage = () => {
  const { addItem, items } = useCart();
  const { id } = useParams<{ id: string }>();
  const product = getProduct(id || "");
  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState("");
  const [quantity, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [imageLoaded, setImageLoaded] = useState<Record<number, boolean>>({});

  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    setImageLoaded({});
    setActiveImage(0);
    setSize("");
    setQty(1);
    setAdded(false);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-muted-foreground">
        Product not found.
      </div>
    );
  }

  const images = product.productPageImages;

  const goNext = () => {
    setImageLoaded({});
    setActiveImage((prev) => (prev + 1) % images.length);
  };
  const goPrev = () => {
    setImageLoaded({});
    setActiveImage((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? goNext() : goPrev();
    }
    touchStartX.current = null;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  return (
    <main className="min-h-screen section-padding">
      {PREORDER_ENABLED && <CartIcon />}
      <Link
        to="/merch"
        className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors mb-12"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Images */}
        <div className="flex flex-col gap-4">
          <div
            className="relative overflow-hidden bg-card group cursor-zoom-in"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onClick={() => setIsZoomed(!isZoomed)}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setIsZoomed(false)}
          >
            {!imageLoaded[activeImage] && (
              <div className="absolute inset-0 bg-muted animate-pulse" />
            )}
            <img
              key={images[activeImage]}
              src={reMerchTransform(images[activeImage], "w-1400,q-70,f-auto")}
              alt={product.name}
              className={`w-full aspect-[4/5] object-contain transition-all duration-500 ${
                imageLoaded[activeImage] ? "opacity-100" : "opacity-0"
              } ${isZoomed ? "scale-[2] cursor-zoom-out" : ""}`}
              style={isZoomed ? { transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` } : undefined}
              onLoad={() => setImageLoaded((prev) => ({ ...prev, [activeImage]: true }))}
            />
            {images.length > 1 && !isZoomed && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); goPrev(); }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-background/70 backdrop-blur-sm border border-border text-foreground opacity-100 lg:opacity-0 lg:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 hover:bg-background"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); goNext(); }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-background/70 backdrop-blur-sm border border-border text-foreground opacity-100 lg:opacity-0 lg:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 hover:bg-background"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={(e) => { e.stopPropagation(); setActiveImage(i); }}
                      className={`w-1.5 h-1.5 rounded-full transition-colors ${
                        activeImage === i ? "bg-foreground" : "bg-foreground/30"
                      }`}
                      aria-label={`View image ${i + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`overflow-hidden bg-card border transition-colors ${
                    activeImage === i
                      ? "border-foreground"
                      : "border-border hover:border-muted-foreground"
                  }`}
                >
                  <img
                    src={reMerchTransform(img, "w-600,q-70,f-auto")}
                    alt={`${product.name} view ${i + 1}`}
                    className="w-full aspect-square object-cover"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details and preorder controls */}
        <div className="flex flex-col justify-center">
          <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4">
            Drop // 02
          </p>
          <h1 className="text-2xl md:text-3xl tracking-[0.15em] uppercase text-foreground mb-4 font-medium">
            {product.name}
          </h1>
          <p className="text-lg tracking-wide mb-6">{formatPrice(product.price)}</p>
          {PREORDER_ENABLED ? (
            <div className="flex flex-col gap-5">
              <fieldset>
                <legend className="text-xs tracking-[0.25em] uppercase text-muted-foreground mb-3">Size</legend>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(s => (
                    <button key={s} type="button" aria-pressed={size === s} onClick={() => {setSize(s); setAdded(false);}} className={`w-12 h-12 border text-sm tracking-wider transition-colors ${size === s ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground text-foreground"}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div>
                <label htmlFor="preorder-quantity" className="block text-xs tracking-[0.25em] uppercase text-muted-foreground mb-3">Quantity</label>
                <input id="preorder-quantity" type="number" min={1} max={99} value={quantity} onChange={e => {setQty(Math.max(1, Math.min(99, Math.floor(Number(e.target.value)) || 1))); setAdded(false);}} className="w-24 h-12 px-3 bg-card border border-border focus:border-foreground text-foreground" />
              </div>
              <button type="button" disabled={!size || (items.find(i => i.productId === String(product.id) && i.size === size)?.quantity || 0) + quantity > 99} onClick={() => {addItem(String(product.id), size, quantity); setAdded(true);}} className="border border-foreground px-6 py-4 text-xs tracking-[0.25em] uppercase transition-colors hover:bg-foreground hover:text-background disabled:opacity-40 disabled:cursor-not-allowed">
                Add to preorder
              </button>
              {added && <p role="status" className="text-sm text-foreground">Added to your preorder. <Link className="underline underline-offset-4" to="/cart">View preorder</Link></p>}
              <Link to="/cart" className="text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground underline underline-offset-4">View preorder</Link>
              <p className="text-xs text-muted-foreground leading-relaxed">No payment required now. We'll contact you to confirm your request and arrange payment and collection.</p>
            </div>
          ) : <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground/60">Collection piece.</p>}
        </div>
      </div>
    </main>
  );
};

export default ProductPage;
