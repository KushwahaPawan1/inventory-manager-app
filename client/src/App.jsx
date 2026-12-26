
import { useEffect, useState } from "react";
import "./App.css";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [stockError, setStockError] = useState("");
  const [lowStockOnly, setLowStockOnly] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: "", quantity: "" });
  const [addingProduct, setAddingProduct] = useState(false);
  const [addError, setAddError] = useState("");
  const [deleteCandidate, setDeleteCandidate] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [deleteError, setDeleteError] = useState("");

  // Fetch all products from backend
  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch(`${API_BASE_URL}/api/products`);

        if (!response.ok) {
          throw new Error("Products load nahi hue");
        }

        const data = await response.json();
        setProducts(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  // Stock In / Stock Out
  async function changeStock(id, action) {
    setUpdatingId(id);
    setStockError("");

    try {
      const response = await fetch(`${API_BASE_URL}/api/products/${id}/stock`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          action,
          quantity: 1
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Stock update nahi hua");
      }

      // Update only the product that was clicked
      setProducts((previousProducts) =>
        previousProducts.map((product) =>
          product._id === id ? data : product
        )
      );
    } catch (error) {
      setStockError(error.message);
    } finally {
      setUpdatingId(null);
    }
  }

  async function addProduct(event) {
    event.preventDefault();
    setAddError("");

    const name = newProduct.name.trim();
    const quantity = Number(newProduct.quantity);

    if (!name) {
      setAddError("Enter a product name.");
      return;
    }

    if (!Number.isSafeInteger(quantity) || quantity < 0) {
      setAddError("Initial quantity must be a whole number of 0 or more.");
      return;
    }

    setAddingProduct(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, quantity })
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Product could not be added.");
      }

      setProducts((previousProducts) => [data, ...previousProducts]);
      setNewProduct({ name: "", quantity: "" });
    } catch (error) {
      setAddError(error.message);
    } finally {
      setAddingProduct(false);
    }
  }

  async function deleteProduct() {
    if (!deleteCandidate) return;
    setDeletingId(deleteCandidate._id);
    setDeleteError("");
    try {
      const response = await fetch(`${API_BASE_URL}/api/products/${deleteCandidate._id}`, { method: "DELETE" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Product could not be deleted.");
      setProducts((previousProducts) => previousProducts.filter((product) => product._id !== deleteCandidate._id));
      setDeleteCandidate(null);
    } catch (error) {
      setDeleteError(error.message);
    } finally {
      setDeletingId(null);
    }
  }

  // Low stock filter
  const visibleProducts = lowStockOnly
    ? products.filter((product) => product.quantity <= 5)
    : products;

  // Calculate total stock
  const totalStock = products.reduce(
    (total, product) => total + product.quantity,
    0
  );

  // Count low stock products
  const lowStockCount = products.filter(
    (product) => product.quantity <= 5
  ).length;

  return (
    <main className="page">
      <div className="dashboard">

        {/* Header */}
        <header className="header">
          <div>
            <p className="eyebrow">INVENTORY MANAGEMENT</p>
            <h1>Inventory Manager<span>.</span></h1>
            <p className="subtitle">
              Manage your products and keep track of your stock.
            </p>
          </div>

          <div className="live-status">
            <span className="status-dot"></span>
            System Online
          </div>
        </header>

        {/* Dashboard Statistics */}
        <section className="stats-grid">

          <div className="stat-card">
            <p>Total Products</p>
            <h2>{products.length}</h2>
            <span>Products in inventory</span>
          </div>

          <div className="stat-card">
            <p>Total Stock</p>
            <h2>{totalStock}</h2>
            <span>Available units</span>
          </div>

          <div className="stat-card warning-card">
            <p>Low Stock</p>
            <h2>{lowStockCount}</h2>
            <span>5 or fewer units</span>
          </div>

        </section>

        {/* Inventory Section */}
        <section className="inventory-panel">

          <div className="inventory-header">
            <div>
              <p className="eyebrow">YOUR COLLECTION</p>
              <h2>All Products</h2>
              <p className="inventory-subtitle">
                Manage your available inventory.
              </p>
            </div>

            <label className="filter-toggle">
              <input
                type="checkbox"
                checked={lowStockOnly}
                onChange={(event) =>
                  setLowStockOnly(event.target.checked)
                }
              />
              <span className="custom-checkbox"></span>
              Low stock only
            </label>
          </div>

          <form className="add-product-form" onSubmit={addProduct}>
            <div className="form-heading">
              <span className="form-mark">+</span>
              <div>
                <h3>Add a product</h3>
                <p>Set its opening quantity for the inventory.</p>
              </div>
            </div>

            <label>
              <span>PRODUCT NAME</span>
              <input
                type="text"
                value={newProduct.name}
                onChange={(event) =>
                  setNewProduct((product) => ({
                    ...product,
                    name: event.target.value
                  }))
                }
                placeholder="e.g. Desk lamp"
                maxLength="120"
                disabled={addingProduct}
              />
            </label>

            <label className="quantity-input">
              <span>INITIAL QUANTITY</span>
              <input
                type="number"
                value={newProduct.quantity}
                onChange={(event) =>
                  setNewProduct((product) => ({
                    ...product,
                    quantity: event.target.value
                  }))
                }
                placeholder="0"
                min="0"
                step="1"
                inputMode="numeric"
                disabled={addingProduct}
              />
            </label>

            <button className="add-product-button" type="submit" disabled={addingProduct}>
              {addingProduct ? "Adding..." : "Add product"}
            </button>
          </form>

          {addError && <div className="error-message add-error">{addError}</div>}

          {/* Error Messages */}
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {stockError && (
            <div className="error-message">
              {stockError}
            </div>
          )}

          {/* Loading */}
          {loading ? (
            <div className="empty-state">
              <div className="loader"></div>
              <p>Loading inventory...</p>
            </div>
          ) : error ? (
            <div className="empty-state">
              <p>Unable to load inventory.</p>
            </div>
          ) : visibleProducts.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">◇</span>
              <h3>
                {lowStockOnly
                  ? "No low-stock products"
                  : "No products found"}
              </h3>
              <p>
                {lowStockOnly
                  ? "All products have sufficient stock."
                  : "Your inventory is currently empty."}
              </p>
            </div>
          ) : (

            /* Products Table */
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>PRODUCT</th>
                    <th>QUANTITY</th>
                    <th>STATUS</th>
                    <th className="actions-heading">ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {visibleProducts.map((product) => (
                    <tr key={product._id}>

                      <td>
                        <div className="product-name">
                          <span className="product-icon">◇</span>
                          <strong>{product.name}</strong>
                        </div>
                      </td>

                      <td>
                        <span className="quantity">
                          {product.quantity}
                        </span>
                        <span className="unit"> units</span>
                      </td>

                      <td>
                        <span
                          className={
                            product.quantity <= 5
                              ? "stock-badge low"
                              : "stock-badge healthy"
                          }
                        >
                          {product.quantity <= 5
                            ? "Low Stock"
                            : "In Stock"}
                        </span>
                      </td>

                      <td>
                        <div className="action-buttons">

                          <button
                            className="stock-in"
                            type="button"
                            disabled={updatingId !== null}
                            onClick={() =>
                              changeStock(product._id, "in")
                            }
                          >
                            + Stock In
                          </button>

                          <button
                            className="delete-product"
                            type="button"
                            disabled={updatingId !== null || deletingId !== null}
                            onClick={() => { setDeleteError(""); setDeleteCandidate(product); }}
                          >
                            Delete
                          </button>

                          <button
                            className="stock-out"
                            type="button"
                            disabled={
                              updatingId !== null ||
                              product.quantity === 0
                            }
                            onClick={() =>
                              changeStock(product._id, "out")
                            }
                          >
                            − Stock Out
                          </button>

                          {updatingId === product._id && (
                            <span className="updating">
                              Updating...
                            </span>
                          )}

                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          )}

          <div className="inventory-footer">
            Showing {visibleProducts.length} of {products.length} products
          </div>

        </section>

        {deleteCandidate && (
          <div className="dialog-backdrop" role="presentation">
            <section className="delete-dialog" role="dialog" aria-modal="true" aria-labelledby="delete-dialog-title">
              <p className="eyebrow">DELETE PRODUCT</p>
              <h2 id="delete-dialog-title">Remove {deleteCandidate.name}?</h2>
              <p>This permanently removes the product and its current stock from inventory.</p>
              {deleteError && <div className="error-message">{deleteError}</div>}
              <div className="dialog-actions">
                <button className="dialog-cancel" type="button" disabled={deletingId !== null} onClick={() => setDeleteCandidate(null)}>Keep product</button>
                <button className="dialog-delete" type="button" disabled={deletingId !== null} onClick={deleteProduct}>{deletingId ? "Deleting..." : "Delete product"}</button>
              </div>
            </section>
          </div>
        )}

        <footer>
          <p>INVENTORY MANAGER · BUILT WITH REACT & NODE.JS</p>
        </footer>

      </div>
    </main>
  );
}

export default App;
