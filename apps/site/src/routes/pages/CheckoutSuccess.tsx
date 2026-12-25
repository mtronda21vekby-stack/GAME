import React from "react";
import { ShopLayout, ShopEmpty } from "../../components/ShopLayout";
import { formatCoins } from "../../lib/store";
import { getCommerceOrder, type CommerceOrder } from "../../lib/commerce";

export function CheckoutSuccess() {
  const orderId = React.useMemo(() => new URLSearchParams(window.location.search).get("order")?.trim() ?? "", []);
  const [order, setOrder] = React.useState<CommerceOrder | null>(null);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    if (!orderId) {
      setError("order_id_missing");
      return;
    }

    const controller = new AbortController();
    void getCommerceOrder(orderId, controller.signal)
      .then(setOrder)
      .catch((reason: unknown) => {
        if (!controller.signal.aborted) setError(reason instanceof Error ? reason.message : "order_not_found");
      });
    return () => controller.abort();
  }, [orderId]);

  const fulfilled = order?.status === "fulfilled";
  return (
    <ShopLayout step="success" title="Статус заказа">
      {!order && !error && <p role="status">Проверяем заказ…</p>}
      {error && (
        <ShopEmpty
          title={/order_(id_missing|not_found)/.test(error) ? "Заказ не найден" : "Заказ не подтверждён"}
          text={orderId ? "Проверь ссылку на заказ или обратись в поддержку." : "В ссылке нет номера заказа."}
        >
          <a href="/store" className="bcShopAction">
            Открыть магазин
          </a>
          <a href="/support" className="bcShopBack">
            Поддержка ↗
          </a>
        </ShopEmpty>
      )}
      {order && (
        <div className="bcShopSplit">
          <section className="bcCommerceLines" aria-labelledby="order-contents">
            <h2 id="order-contents">Состав заказа</h2>
            {order.items.map((line) => (
              <div className="bcCommerceSummary__row" key={line.itemId}>
                <span>
                  {line.title} × {line.quantity}
                </span>
                <strong>{formatCoins(line.lineTotal)} BC</strong>
              </div>
            ))}
            <div className="bcCommerceSummary__row bcCommerceSummary__row--total">
              <span>Итого</span>
              <strong>{formatCoins(order.total)} BC</strong>
            </div>
          </section>
          <aside className="bcShopBill" aria-labelledby="order-success-title">
            <h2 id="order-success-title">{fulfilled ? "Предметы выданы" : "Платёж подтверждён"}</h2>
            <p>
              Оплата тестовая.{" "}
              {fulfilled ? "Предметы добавлены в коллекцию." : "Выдача предметов ещё не подтверждена."}
            </p>
            <dl className="bcShopReceipt">
              <dt>Заказ</dt>
              <dd>{order.id}</dd>
              <dt>Дата</dt>
              <dd>{new Date(order.createdAt).toLocaleString("ru-RU")}</dd>
              <dt>BlackCrown ID</dt>
              <dd>{order.userId}</dd>
            </dl>
            <a href="/account" className="bcShopAction">
              Открыть профиль <span aria-hidden="true">→</span>
            </a>
          </aside>
        </div>
      )}
    </ShopLayout>
  );
}

export default CheckoutSuccess;
