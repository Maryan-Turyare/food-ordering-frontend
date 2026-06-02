import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ORDER_API = "http://localhost:5111/api/Order";
const FOOD_API = "http://localhost:5111/api/Food";

function Orders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  const [customerName, setCustomerName] = useState("");
  const [foodId, setFoodId] = useState("");
  const [quantity, setQuantity] = useState("1");

  const [editingId, setEditingId] = useState(null);
  const [editCustomerName, setEditCustomerName] = useState("");
  const [editFoodId, setEditFoodId] = useState("");
  const [editQuantity, setEditQuantity] = useState("");
  const isLoggedIn = Boolean(localStorage.getItem("token"));

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-slate-900/60 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20";

  const fetchOrders = async () => {
    try {
      const res = await axios.get(ORDER_API);
      setOrders(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchFoods = async () => {
    try {
      const res = await axios.get(FOOD_API);
      setFoods(res.data);
      if (res.data.length > 0 && !foodId) {
        setFoodId(String(res.data[0].id));
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      await Promise.all([fetchOrders(), fetchFoods()]);
      setLoading(false);
    };
    load();
  }, []);

  const getFoodName = (id) => {
    const food = foods.find((f) => f.id === id);
    return food ? food.name : `Food #${id}`;
  };

  const handleAddOrder = async (e) => {
    e.preventDefault();
    if (!customerName.trim() || !foodId || !quantity) return;
    if (!isLoggedIn) {
      alert("Fadlan marka hore login samee si aad u dalbato.");
      navigate("/login?redirect=/orders");
      return;
    }

    try {
      await axios.post(ORDER_API, {
        customerName: customerName.trim(),
        foodId: parseInt(foodId, 10),
        quantity: parseInt(quantity, 10),
      });
      setCustomerName("");
      setQuantity("1");
      fetchOrders();
    } catch (error) {
      console.log(error);
    }
  };

  const startEdit = (order) => {
    setEditingId(order.id);
    setEditCustomerName(order.customerName);
    setEditFoodId(String(order.foodId));
    setEditQuantity(String(order.quantity));
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditCustomerName("");
    setEditFoodId("");
    setEditQuantity("");
  };

  const handleUpdate = async (id) => {
    if (!editCustomerName.trim() || !editFoodId || !editQuantity) return;

    try {
      await axios.put(`${ORDER_API}/${id}`, {
        customerName: editCustomerName.trim(),
        foodId: parseInt(editFoodId, 10),
        quantity: parseInt(editQuantity, 10),
      });
      cancelEdit();
      fetchOrders();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${ORDER_API}/${id}`);
      setOrders((prev) => prev.filter((o) => o.id !== id));
      if (editingId === id) cancelEdit();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="fixed inset-0 z-10 overflow-y-auto text-left bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950">
      <div
        className="pointer-events-none fixed -top-24 -left-24 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none fixed -bottom-32 -right-16 h-80 w-80 rounded-full bg-amber-500/15 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <header className="mb-8 flex flex-col gap-6 rounded-2xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:mb-10 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-6">
          <div className="flex min-w-0 flex-1 items-start gap-4 sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-500/25 sm:h-14 sm:w-14 sm:rounded-2xl">
              <svg
                className="h-6 w-6 text-white sm:h-7 sm:w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.75}
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15a2.25 2.25 0 012.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v9.75c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z"
                />
              </svg>
            </div>
            <div className="min-w-0 text-left">
              <h1 className="!m-0 truncate text-2xl font-bold tracking-tight !text-white sm:text-3xl">
                Orders
              </h1>
              <p className="mt-1.5 text-sm text-slate-400 sm:text-base">
                Manage customer orders · Add, edit & delete
              </p>
              {orders.length > 0 && (
                <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-200">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" />
                  {orders.length} {orders.length === 1 ? "order" : "orders"}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-gradient-to-r from-emerald-500 to-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:from-emerald-400 hover:to-emerald-500 active:scale-[0.98] sm:w-auto"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
              />
            </svg>
            Dashboard
          </button>
        </header>

        <section className="mb-10 rounded-2xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-6">
          <h2 className="!m-0 mb-1 text-lg font-semibold !text-white sm:text-xl">
            New order
          </h2>
          <p className="mb-5 text-sm text-slate-400">POST · api/Order</p>
          {!isLoggedIn && (
            <p className="mb-5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">
              Si aad u dalbato, fadlan{" "}
              <button
                type="button"
                onClick={() => navigate("/login?redirect=/orders")}
                className="font-semibold underline underline-offset-2 hover:text-white"
              >
                login samee
              </button>
              .
            </p>
          )}

          {foods.length === 0 ? (
            <p className="rounded-xl border border-dashed border-white/15 bg-slate-900/40 px-4 py-3 text-sm text-slate-400">
              Add foods on the Dashboard first, then create orders here.
            </p>
          ) : (
            <form
              onSubmit={handleAddOrder}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
                  Customer
                </label>
                <input
                  type="text"
                  placeholder="Customer name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
                  Food
                </label>
                <select
                  value={foodId}
                  onChange={(e) => setFoodId(e.target.value)}
                  className={inputClass}
                >
                  {foods.map((food) => (
                    <option key={food.id} value={food.id} className="bg-slate-900">
                      {food.name} — ${food.price}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
                  Quantity
                </label>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="flex items-end sm:col-span-2 lg:col-span-1">
                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-amber-500/30 transition hover:from-amber-400 hover:to-orange-400 active:scale-[0.98]"
                >
                  + Add Order
                </button>
              </div>
            </form>
          )}
        </section>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="animate-pulse rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <div className="h-6 w-1/3 rounded-lg bg-slate-700/80" />
                <div className="mt-4 h-4 w-1/2 rounded-lg bg-slate-700/50" />
              </div>
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 bg-white/5 py-16 text-center backdrop-blur-xl">
            <p className="text-4xl" aria-hidden>
              📋
            </p>
            <p className="mt-4 text-lg font-medium text-white">No orders yet</p>
            <p className="mt-2 text-sm text-slate-400">
              Create your first order using the form above
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {orders.map((order) => {
              const isEditing = editingId === order.id;

              return (
                <article
                  key={order.id}
                  className={`rounded-2xl border bg-white/5 p-5 shadow-2xl backdrop-blur-xl transition sm:p-6 ${
                    isEditing
                      ? "border-amber-500/40 ring-1 ring-amber-500/20"
                      : "border-white/10 hover:border-emerald-500/30"
                  }`}
                >
                  {isEditing ? (
                    <div className="space-y-3">
                      <p className="text-xs font-medium uppercase tracking-wider text-amber-300/80">
                        Editing order #{order.id}
                      </p>
                      <input
                        type="text"
                        value={editCustomerName}
                        onChange={(e) => setEditCustomerName(e.target.value)}
                        className={inputClass}
                        placeholder="Customer name"
                      />
                      <select
                        value={editFoodId}
                        onChange={(e) => setEditFoodId(e.target.value)}
                        className={inputClass}
                      >
                        {foods.map((food) => (
                          <option
                            key={food.id}
                            value={food.id}
                            className="bg-slate-900"
                          >
                            {food.name}
                          </option>
                        ))}
                      </select>
                      <input
                        type="number"
                        min="1"
                        value={editQuantity}
                        onChange={(e) => setEditQuantity(e.target.value)}
                        className={inputClass}
                        placeholder="Quantity"
                      />
                      <div className="flex gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => handleUpdate(order.id)}
                          className="flex-1 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 py-2 text-sm font-semibold text-white shadow-md transition hover:from-amber-400 hover:to-orange-400"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={cancelEdit}
                          className="rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-white/10"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                            Order #{order.id}
                          </p>
                          <h2 className="!m-0 mt-1 text-xl font-semibold !text-white">
                            {order.customerName}
                          </h2>
                        </div>
                        <span className="shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                          Active
                        </span>
                      </div>

                      <div className="mt-4 space-y-2 rounded-xl border border-white/10 bg-slate-900/40 px-4 py-3 text-sm">
                        <div className="flex justify-between gap-2">
                          <span className="text-slate-500">Food</span>
                          <span className="font-medium text-amber-200">
                            {getFoodName(order.foodId)}
                          </span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="text-slate-500">Quantity</span>
                          <span className="font-medium text-white">
                            × {order.quantity}
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 flex gap-2">
                        <button
                          type="button"
                          onClick={() => startEdit(order)}
                          className="flex-1 rounded-xl border border-amber-500/40 bg-amber-500/10 py-2 text-sm font-semibold text-amber-200 transition hover:bg-amber-500/20"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(order.id)}
                          className="flex-1 rounded-xl bg-gradient-to-r from-red-500 to-red-600 py-2 text-sm font-semibold text-white shadow-md shadow-red-500/20 transition hover:from-red-400 hover:to-red-500"
                        >
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </article>
              );
            })}
          </div>
        )}

        <p className="mt-12 pb-6 text-center text-xs text-slate-500">
          Food ordering · Orders management
        </p>
      </div>
    </div>
  );
}

export default Orders;
