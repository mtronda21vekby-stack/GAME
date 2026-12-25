import React from "react";
import { ShopLayout, ShopEmpty } from "../../components/ShopLayout";
import { nav } from "../../lib/nav";
import { formatCoins } from "../../lib/store";
import {
  clearCartIfUnchanged,
  createCheckoutIdempotencyKey,
  getCartItems,
  isCartUnchanged,
  requestCommerceQuote,
  submitMockCheckout,
  type CommerceQuote
} from "../../lib/commerce";

export function Checkout() {
  const [quote, setQuote] = React.useState<CommerceQuote | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState("");
  const idempotencyKeyRef = React.useRef(createCheckoutIdempotencyKey());
  const submittingRef = React.useRef(false);
  const cartItems = React.useMemo(getCartItems, []);
  const cartLines = React.useMemo(
    () => cartItems.map(({ item, quantity }) => ({ itemId: item.id, quantity })),
    [cartItems]
  );
  const fallbackTotal = cartItems.reduce((sum, line) => sum + line.lineTotal, 0);

  React.useEffect(() => {
    if (!cartItems.length) {
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError("");
    void requestCommerceQuote(cartLines, controller.signal)
      .then((nextQuote) => setQuote(nextQuote))
      .catch((reason: unknown) => {
        if (!controller.signal.aborted) {
          setError(reason instanceof Error ? reason.message : "Не удалось проверить заказ.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [cartLines]);

  async function placeOrder() {
    if (submittingRef.current || loading || !quote || !cartItems.length) return;
    if (!isCartUnchanged(cartLines)) {
      setError("Корзина изменилась. Вернись в корзину и проверь заказ перед оплатой.");
      return;
    }
    submittingRef.current = true;
    setSubmitting(true);
    setError("");

    try {
      const order = await submitMockCheckout(idempotencyKeyRef.current, cartLines);
      clearCartIfUnchanged(cartLines);
      nav(`/checkout/success?order=${encodeURIComponent(order.id)}`);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Не удалось создать заказ.");
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  const total = quote?.total ?? fallbackTotal;

  return (
    <ShopLayout step="checkout" title="Оформление">
      {!cartItems.length ? (
        <ShopEmpty title="Нечего оформлять" text="В корзине пока нет предметов." />
      ) : (
        <div className="bcShopSplit">
          <section className="bcCommerceLines" aria-labelledby="checkout-summary-title">
            <h2 id="checkout-summary-title">Состав заказа</h2>
            {(
              quote?.items ??
              cartItems.map(({ item, quantity, lineTotal }) => ({
                itemId: item.id,
                title: item.title,
                quantity,
                lineTotal
              }))
            ).map((line) => (
              <div className="bcCommerceSummary__row" key={line.itemId}>
                <span>
                  {line.title} × {line.quantity}
                </span>
                <strong>{formatCoins(line.lineTotal)} BC</strong>
              </div>
            ))}
            <div className="bcCommerceSummary__row bcCommerceSummary__row--total">
              <span>Итого</span>
              <strong>{formatCoins(total)} BC</strong>
            </div>
            <button className="bcShopBack" type="button" onClick={() => nav("/cart")} disabled={submitting}>
              Изменить корзину
            </button>
          </section>
          <aside className="bcShopBill" aria-labelledby="checkout-payment-title">
            <h2 id="checkout-payment-title">Тестовая оплата</h2>
            <p>Реальное списание денег не выполняется. Банковские данные не нужны.</p>
            <label className="bcShopGateway">
              <input type="radio" name="payment" value="mock" defaultChecked />
              <span>BlackCrown Mock Gateway</span>
            </label>
            {error && (
              <div className="bcShopNotice" role="alert">
                {error === "payment_provider_unavailable" ? (
                  "Тестовая оплата сейчас недоступна. Заказ не оформлен."
                ) : error.includes("_") ? (
                  <>
                    Не удалось {quote ? "оформить" : "проверить"} заказ.{" "}
                    {quote ? "Повтори попытку позже." : "Вернись в корзину и попробуй ещё раз."}
                    <small>{error}</small>
                  </>
                ) : (
                  error
                )}
              </div>
            )}
            <button
              type="button"
              className="bcShopAction"
              onClick={placeOrder}
              disabled={loading || submitting || !quote}
            >
              {submitting
                ? "Создаём заказ…"
                : loading
                  ? "Проверяем цены…"
                  : quote
                    ? `Оплатить ${formatCoins(total)} BC`
                    : "Заказ не проверен"}
            </button>
          </aside>
        </div>
      )}
    </ShopLayout>
  );
}

export default Checkout;
