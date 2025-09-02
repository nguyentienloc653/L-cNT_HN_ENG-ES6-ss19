import { useMemo } from "react";

interface State {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export default function Ex1() {
  const cartItems: State[] = useMemo(
    () => [
      { id: 1, name: "sản phẩm A", price: 100000, quantity: 2 },
      { id: 2, name: "sản phẩm B", price: 200000, quantity: 1 },
    ],
    []
  );

  const totalPrice = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cartItems]);

  return (
    <div>
      <div>
        {cartItems.map((item) => (
          <tr key={item.id}>
            <td>{item.name}</td>
            <td>{item.price.toLocaleString()}</td>
            <td>{item.quantity}</td>
            <td>{(item.price * item.quantity).toLocaleString()}</td>
          </tr>
        ))}
      </div>

      <h3 style={{ marginTop: "20px" }}>
        Tổng đơn hàng: {totalPrice.toLocaleString()} VNĐ
      </h3>
    </div>
  );
}
