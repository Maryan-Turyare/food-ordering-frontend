import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5111/api/Food";

function Dashboard() {
  const [foods, setFoods] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [loading, setLoading] = useState(true);



  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  const fetchFoods = () => {
    setLoading(true);
    axios
      .get(API)
      .then((res) => setFoods(res.data))
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  const handleAddFood = async (e) => {
    e.preventDefault();
    if (!name.trim() || !price) return;
    try {
      const res = await axios.post(API, {
        name: name.trim(),
        price: parseFloat(price),
        description: description.trim(),
      });
      setFoods((prev) => [...prev, res.data]);
      setName("");
      setPrice("");
      setDescription("");
    } catch (error) {
      console.log(error);
    }
  };

  const startEdit = (food) => {
    setEditingId(food.id);
    setEditName(food.name);
    setEditPrice(String(food.price));
    setEditDescription(food.description || "");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName("");
    setEditPrice("");
    setEditDescription("");
  };

  const handleUpdateFood = async (id) => {
    if (!editName.trim() || !editPrice) return;
    try {
      const res = await axios.put(`${API}/${id}`, {
        name: editName.trim(),
        price: parseFloat(editPrice),
        description: editDescription.trim(),
      });
      setFoods((prev) => prev.map((f) => (f.id === id ? res.data : f)));
      cancelEdit();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      setFoods((prev) => prev.filter((food) => food.id !== id));
      if (editingId === id) cancelEdit();
    } catch (error) {
      console.log(error);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-slate-900/60 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20";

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
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-lg shadow-emerald-500/25 sm:h-14 sm:w-14 sm:rounded-2xl">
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
                  d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 013.75-.615A3.001 3.001 0 0118 9.35V9.35m-14.25 0a3.004 3.004 0 013.75-.615A3.004 3.004 0 0118 9.35"
                />
              </svg>
            </div>
            <div className="min-w-0 text-left">
              <h1 className="!m-0 truncate text-2xl font-bold tracking-tight !text-white sm:text-3xl">
                Food Menu
              </h1>
              <p className="mt-1.5 text-sm text-slate-400 sm:text-base">
                Add, edit & manage your dishes
              </p>
              {foods.length > 0 && (
                <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  {foods.length} {foods.length === 1 ? "dish" : "dishes"} available
                </span>
              )}
            </div>
          </div>

          <button
            onClick={() => (window.location.href = "/orders")}
            className="rounded-lg bg-blue-500 px-5 py-2 text-white hover:bg-blue-600"
          >
            Orders
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-gradient-to-r from-red-500 to-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-500/25 transition hover:from-red-400 hover:to-red-500 active:scale-[0.98] sm:w-auto"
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
                d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9"
              />
            </svg>
            Logout
          </button>
        </header>

        <section className="mb-10 rounded-2xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-6">
          <h2 className="!m-0 mb-1 text-lg font-semibold !text-white sm:text-xl">
            Add new food
          </h2>
          <p className="mb-5 text-sm text-slate-400">POST · api/Food</p>

          <form onSubmit={handleAddFood} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-1">
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
                Name
              </label>
              <input
                type="text"
                placeholder="e.g. Pizza"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
                Price
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                placeholder="9.99"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2 lg:col-span-1">
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
                Description
              </label>
              <input
                type="text"
                placeholder="Optional"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={inputClass}
              />
            </div>
            <div className="flex items-end sm:col-span-2 lg:col-span-1">
              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:from-emerald-400 hover:to-emerald-500 active:scale-[0.98]"
              >
                + Add Food
              </button>
            </div>
          </form>
        </section>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="animate-pulse overflow-hidden rounded-2xl border border-white/10 bg-white/5"
              >
                <div className="h-32 bg-slate-800/60" />
                <div className="space-y-3 p-6">
                  <div className="h-5 w-2/3 rounded-lg bg-slate-700/80" />
                  <div className="h-4 w-full rounded-lg bg-slate-700/50" />
                  <div className="h-10 w-full rounded-xl bg-slate-700/60" />
                </div>
              </div>
            ))}
          </div>
        ) : foods.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 bg-white/5 py-16 text-center backdrop-blur-xl">
            <p className="text-4xl" aria-hidden>
              🍽️
            </p>
            <p className="mt-4 text-lg font-medium text-white">No dishes yet</p>
            <p className="mt-2 text-sm text-slate-400">
              Use the form above to add your first food
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {foods.map((food, index) => {
              const emojis = ["🍕", "🍔", "🍝", "🥗", "🌮", "🍗"];
              const emoji = emojis[index % emojis.length];
              const isEditing = editingId === food.id;

              return (
                <article
                  key={food.id}
                  className={`overflow-hidden rounded-2xl border bg-white/5 shadow-2xl backdrop-blur-xl transition duration-300 ${
                    isEditing
                      ? "border-amber-500/40 ring-1 ring-amber-500/20"
                      : "border-white/10 hover:-translate-y-1 hover:border-emerald-500/30"
                  }`}
                >
                  <div className="flex h-28 items-center justify-center bg-gradient-to-br from-emerald-500/25 to-amber-500/15">
                    <span className="text-5xl">{emoji}</span>
                  </div>

                  <div className="p-5 sm:p-6">
                    {isEditing ? (
                      <div className="space-y-3">
                        <p className="text-xs font-medium uppercase tracking-wider text-amber-300/80">
                          Editing
                        </p>
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className={inputClass}
                          placeholder="Name"
                        />
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          value={editPrice}
                          onChange={(e) => setEditPrice(e.target.value)}
                          className={inputClass}
                          placeholder="Price"
                        />
                        <input
                          type="text"
                          value={editDescription}
                          onChange={(e) => setEditDescription(e.target.value)}
                          className={inputClass}
                          placeholder="Description"
                        />
                        <div className="flex gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => handleUpdateFood(food.id)}
                            className="flex-1 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 py-2 text-sm font-semibold text-white shadow-md shadow-amber-500/25 transition hover:from-amber-400 hover:to-orange-400"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={cancelEdit}
                            className="rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <h2 className="!m-0 line-clamp-2 text-lg font-semibold !text-white">
                          {food.name}
                        </h2>
                        {food.description && (
                          <p className="mt-2 line-clamp-2 text-sm text-slate-400">
                            {food.description}
                          </p>
                        )}
                        <div className="mt-4 border-t border-white/10 pt-4">
                          <p className="text-xs text-slate-500">Price</p>
                          <p className="text-2xl font-bold text-emerald-400">
                            ${food.price}
                          </p>
                        </div>
                        <div className="mt-4 flex gap-2">
                          <button
                            type="button"
                            onClick={() => startEdit(food)}
                            className="flex-1 rounded-xl border border-amber-500/40 bg-amber-500/10 py-2 text-sm font-semibold text-amber-200 transition hover:bg-amber-500/20"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(food.id)}
                            className="flex-1 rounded-xl bg-gradient-to-r from-red-500 to-red-600 py-2 text-sm font-semibold text-white shadow-md shadow-red-500/20 transition hover:from-red-400 hover:to-red-500"
                          >
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="mt-12 pb-6 text-center text-xs text-slate-500">
          Food ordering · Manage your menu
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
