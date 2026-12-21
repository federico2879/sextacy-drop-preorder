import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { getProduct, formatPrice, reMerchTransform } from "@/data/products";
import { PREORDER_ENABLED, PREORDER_ENDPOINT, submitPreorder, type PreorderPayload, type PreorderReceipt } from "@/lib/preorder";
import { ArrowLeft, Minus, Plus, Trash2 } from "lucide-react";

const INPUT_CLASS = "w-full bg-transparent border-b border-border px-0 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground";
const BUTTON_CLASS = "border border-foreground px-6 py-4 text-xs tracking-[0.2em] uppercase text-foreground transition-colors hover:bg-foreground hover:text-background disabled:opacity-40 disabled:cursor-not-allowed";
const PENDING_KEY = "sextacy-drop02-pending";

const CartPage = () => {
  const { items, setQuantity, clearCart, itemCount } = useCart();
  const [receipt, setReceipt] = useState<PreorderReceipt | null>(null);
  const [pending, setPending] = useState<PreorderPayload | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const total = items.reduce((sum, item) => sum + (getProduct(item.productId)?.price || 0) * item.quantity, 0);

  const send = async (payload: PreorderPayload) => {
    if (sending) return;
    setSending(true);
    setError("");
    try {
      sessionStorage.setItem(PENDING_KEY, payload.requestId);
    } catch {}
    try {
      const confirmed = await submitPreorder(payload);
      setReceipt(confirmed);
      setPending(null);
      clearCart();
      try { sessionStorage.removeItem(PENDING_KEY); } catch {}
      window.scrollTo(0, 0);
    } catch {
      setError("We couldn't verify that your request was saved. Retry the same request or use the confirmation page below. Retrying will not create a duplicate.");
    } finally { setSending(false); }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending || pending || !PREORDER_ENABLED || !items.length) return;
    const fd = new FormData(e.currentTarget);
    const value = (key: string) => String(fd.get(key) || "").trim();
    const firstName = value("firstName"), lastName = value("lastName"), email = value("email"), phone = value("phone"), instagram = value("instagram");
    const digits = phone.replace(/\D/g, "");
    if (!firstName || !lastName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^[+\d\s().-]+$/.test(phone) || digits.length < 8 || digits.length > 15) {
      setError("Please enter your name, a valid email address and a valid phone number."); return;
    }
    if (itemCount > 100) {setError("For orders over 100 pieces, please contact us directly.");return;}
    if (!fd.has("privacy")) {setError("Please read and acknowledge the privacy policy.");return;}
    const payload: PreorderPayload = {
      requestId: crypto.randomUUID(), firstName, lastName, email, phone, instagram,
      privacy: true, website: value("website"), items: items.map(item => ({...item})),
    };
    setPending(payload);
    void send(payload);
  };

  if (receipt) return (
    <main className="min-h-screen flex flex-col items-center justify-center section-padding text-center">
      <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-5">Preorder received</p>
      <h1 className="text-3xl md:text-4xl font-medium tracking-wide mb-4">{receipt.code}</h1>
      <p className="text-sm text-muted-foreground mb-5">Keep this code for your preorder.</p>
      <p className="text-lg mb-5">Total: {formatPrice(receipt.total)}</p>
      <p className="text-sm leading-relaxed text-muted-foreground max-w-md mb-10">No payment has been taken. We'll contact you to confirm your request and arrange payment and collection.</p>
      <button type="button" className={BUTTON_CLASS+" mb-4"} onClick={() => navigator.clipboard?.writeText(receipt.code).catch(() => {})}>Copy preorder code</button>
      <Link to="/merch" className={BUTTON_CLASS}>Back to collection</Link>
    </main>
  );

  return (
    <main className="min-h-screen section-padding max-w-3xl mx-auto">
      <Link to="/merch" className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground mb-8"><ArrowLeft className="w-4 h-4" /> Back to collection</Link>
      <h1 className="text-xl tracking-[0.15em] uppercase text-center mb-8">Your preorder</h1>
      {!PREORDER_ENABLED ? (
        <p className="text-sm text-muted-foreground text-center py-16">Preorders are not open yet.</p>
      ) : items.length === 0 ? (
        <div className="text-center py-16"><p className="text-sm text-muted-foreground mb-8">Your preorder is empty.</p><Link to="/merch" className={BUTTON_CLASS}>View collection</Link></div>
      ) : <>
        <div className="flex flex-col divide-y divide-border border-y border-border mb-6">
          {items.map(item => {
            const product = getProduct(item.productId);
            if (!product) return null;
            return <div key={item.productId+"-"+item.size} className="flex items-start sm:items-center gap-3 sm:gap-4 py-4">
              <Link to={`/product/${item.productId}`} className="shrink-0 w-16 h-20 sm:w-20 sm:h-24 bg-card overflow-hidden"><img src={reMerchTransform(product.graphicCover, "w-300,q-70,f-auto")} alt={product.name} className="w-full h-full object-contain"/></Link>
              <div className="flex-1 min-w-0">
                <Link to={`/product/${item.productId}`} className="text-sm tracking-wide uppercase">{product.name}</Link>
                <p className="text-xs text-muted-foreground mt-1">Size {item.size} · {formatPrice(product.price)} each</p>
                <div className="flex items-center gap-2 mt-3">
                  <button disabled={!!pending} onClick={() => setQuantity(item.productId,item.size,item.quantity-1)} aria-label={`Decrease ${product.name}, size ${item.size}`} className="border border-border w-8 h-8 grid place-items-center disabled:opacity-40"><Minus className="w-3 h-3"/></button>
                  <span className="text-sm min-w-5 text-center">{item.quantity}</span>
                  <button disabled={!!pending || item.quantity >= 99} onClick={() => setQuantity(item.productId,item.size,item.quantity+1)} aria-label={`Increase ${product.name}, size ${item.size}`} className="border border-border w-8 h-8 grid place-items-center disabled:opacity-40"><Plus className="w-3 h-3"/></button>
                </div>
              </div>
              <div className="flex flex-col items-end gap-3">
                <p className="text-sm whitespace-nowrap">{formatPrice(product.price * item.quantity)}</p>
                <button disabled={!!pending} onClick={() => setQuantity(item.productId,item.size,0)} aria-label={`Remove ${product.name}, size ${item.size}`} className="text-muted-foreground p-2 hover:text-destructive disabled:opacity-40"><Trash2 className="w-4 h-4"/></button>
              </div>
            </div>;
          })}
        </div>
        <div className="flex justify-between items-center mb-10"><p className="text-sm tracking-[0.2em] uppercase">Total · {itemCount} {itemCount === 1 ? "item" : "items"}</p><p className="text-xl font-medium">{formatPrice(total)}</p></div>
        <h2 className="text-xs tracking-[0.3em] uppercase text-muted-foreground text-center mb-6">Your details</h2>
        <form data-clarity-mask="true" onSubmit={handleSubmit} className="flex flex-col gap-5">
          <fieldset disabled={!!pending} className="flex flex-col gap-5 disabled:opacity-75">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label className="text-xs text-muted-foreground">First name <input className={INPUT_CLASS} name="firstName" required autoComplete="given-name" maxLength={70} /></label>
              <label className="text-xs text-muted-foreground">Last name <input className={INPUT_CLASS} name="lastName" required autoComplete="family-name" maxLength={70} /></label>
            </div>
            <label className="text-xs text-muted-foreground">Email <input className={INPUT_CLASS} name="email" type="email" required autoComplete="email" maxLength={254} /></label>
            <label className="text-xs text-muted-foreground">Phone / WhatsApp <input className={INPUT_CLASS} name="phone" type="tel" required autoComplete="tel" maxLength={25} /></label>
            <label className="text-xs text-muted-foreground">Instagram (optional) <input className={INPUT_CLASS} name="instagram" placeholder="@username" maxLength={32} /></label>
            <div className="hidden" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
            <label className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
              <input name="privacy" type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-white"/>
              <span>I have read the <Link to="/privacy" target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4">Privacy Policy</Link> and agree to the processing of my data to manage this preorder.</span>
            </label>
          </fieldset>
          <p className="text-xs text-muted-foreground leading-relaxed">No payment is taken online. We'll contact you to confirm the preorder and arrange payment and collection.</p>
          {error && <p role="alert" className="text-sm text-red-400 leading-relaxed">{error}</p>}
          <button type="submit" className={BUTTON_CLASS} disabled={sending || !!pending || !items.length}>{sending ? "Submitting…" : "Submit preorder · "+formatPrice(total)}</button>
        </form>
        {pending && !sending && !receipt && (
          <div className="mt-4 flex flex-col gap-3">
            <button type="button" className={BUTTON_CLASS} onClick={() => void send(pending)}>Retry confirmation</button>
            <form data-clarity-mask="true" method="POST" action={PREORDER_ENDPOINT}>
              <input type="hidden" name="payload" value={JSON.stringify(pending)} />
              <input type="hidden" name="mode" value="page" />
              <button type="submit" className={BUTTON_CLASS+" w-full"}>Open confirmation page</button>
            </form>
            <p className="text-xs text-muted-foreground">The second option opens Google’s confirmation page for the same request.</p>
          </div>
        )}
      </>}
    </main>
  );
};
export default CartPage;
