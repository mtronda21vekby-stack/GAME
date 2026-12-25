import React from "react";
import { formatCoins } from "../../lib/store";
import { getCartItems, removeFromCart, setCartQuantity, type CartItem } from "../../lib/commerce";
import { ShopLayout, ShopEmpty, categoryName, rarityName, Sample } from "../../components/ShopLayout";

export function Cart() {
  const [items, setItems] = React.useState<CartItem[]>(getCartItems);

  React.useEffect(() => {
    const refresh = () => setItems(getCartItems());
    window.addEventListener("bc:cart-changed", refresh);
    return () => window.removeEventListener("bc:cart-changed", refresh);
  }, []);

  const count = items.reduce((sum, line) => sum + line.quantity, 0);
  const total = items.reduce((sum, line) => sum + line.lineTotal, 0);

  return (
    <ShopLayout step="cart" title="Корзина">
      {!items.length ? (
        <ShopEmpty title="Корзина пуста" text="Здесь будут выбранные скины, значки и наборы." />
      ) : (
        <div className="bcShopSplit">
          <section aria-label="Состав заказа">
            {items.map(({ item, quantity, lineTotal }) => (
              <article className="bcShopLine" key={item.id}>
                <Sample item={item} />
                <div className="bcCommerceLine__copy">
                  <span className="bcShopDetails">
                    {categoryName(item)} <i aria-hidden="true" />
                    {rarityName(item)}
                  </span>
                  <h2>{item.title}</h2>
                  <button
                    className="bcShopRemove"
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={"Удалить " + item.title}
                  >
                    Удалить
                  </button>
                </div>
                <div role="group" className="bcCommerceQuantity" aria-label={"Количество " + item.title}>
                  <button
                    type="button"
                    onClick={() => setCartQuantity(item.id, quantity - 1)}
                    aria-label="Уменьшить количество"
                  >
                    −
                  </button>
                  <output>{quantity}</output>
                  <button
                    type="button"
                    onClick={() => setCartQuantity(item.id, quantity + 1)}
                    disabled={quantity >= 10}
                    aria-label="Увеличить количество"
                  >
                    +
                  </button>
                </div>
                <strong>{formatCoins(lineTotal)} BC</strong>
              </article>
            ))}
          </section>
          <aside className="bcShopBill" aria-labelledby="cart-summary-title">
            <h2 id="cart-summary-title">Итого</h2>
            <div className="bcCommerceSummary__row">
              <span>Предметов</span>
              <strong>{count}</strong>
            </div>
            <div className="bcCommerceSummary__row bcCommerceSummary__row--total" aria-live="polite">
              <span>Сумма</span>
              <strong>{formatCoins(total)} BC</strong>
            </div>
            <p>При оформлении проверим цены и количество предметов. Оплата тестовая.</p>
            <a href="/checkout" className="bcShopAction">
              Перейти к оформлению <span aria-hidden="true">→</span>
            </a>
          </aside>
        </div>
      )}
    </ShopLayout>
  );
}

export default Cart;
