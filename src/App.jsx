import { useEffect, useState } from "react";
import "./index.css";

function App() {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const fetchProducts = async () => {
			try {
				setLoading(true);
				const response = await fetch(
					"https://api.freeapi.app/api/v1/public/randomproducts",
				);

				if (!response.ok) {
					throw new Error(`API Error: ${response.status}`);
				}

				const data = await response.json();
				console.log("API Response:", data);

				if (
					data.success &&
					data.data &&
					data.data.data &&
					Array.isArray(data.data.data)
				) {
					setProducts(data.data.data);
					setError(null);
				} else {
					throw new Error("Failed to fetch products");
				}
			} catch (err) {
				console.error("Error fetching products:", err);
				setError(err.message);
				setProducts([]);
			} finally {
				setLoading(false);
			}
		};

		fetchProducts();
	}, []);

	return (
		<div className="app-container">
			<header className="header">
				<h1>Product Listing</h1>
				<p>Discover our amazing collection of products</p>
			</header>

			{loading && (
				<div className="loading">
					<div className="spinner"></div>
					<p>Loading products...</p>
				</div>
			)}

			{error && (
				<div className="error-message">
					<p>⚠️ Error: {error}</p>
					<p>Please try refreshing the page.</p>
				</div>
			)}

			{!loading && !error && products.length === 0 && (
				<div className="no-products">
					<p>No products found. Please try again later.</p>
				</div>
			)}

			{!loading && !error && products.length > 0 && (
				<div className="products-container">
					<div className="products-grid">
						{products.map((product) => (
							<div
								key={product.id}
								className="product-card"
							>
								<div className="product-image-wrapper">
									{product.thumbnail ? (
										<img
											src={product.thumbnail}
											alt={product.title}
											className="product-image"
											onError={(e) => {
												e.target.src =
													"https://via.placeholder.com/250?text=No+Image";
											}}
										/>
									) : (
										<div className="no-image">No Image</div>
									)}
								</div>

								<div className="product-details">
									<h3 className="product-title">{product.title}</h3>

									{product.description && (
										<p className="product-description">
											{product.description.substring(0, 100)}...
										</p>
									)}

									<div className="product-footer">
										<div className="price-section">
											<span className="current-price">
												${product.price ? product.price.toFixed(2) : "N/A"}
											</span>
											{product.discountPercentage && (
												<span className="discount-badge">
													-{product.discountPercentage}%
												</span>
											)}
										</div>

										{product.rating && (
											<div className="rating">
												<span className="stars">★</span>
												<span className="rating-value">
													{product.rating.toFixed(1)}
												</span>
											</div>
										)}
									</div>

									{product.stock !== undefined && (
										<p
											className={`stock-status ${product.stock > 0 ? "in-stock" : "out-of-stock"}`}
										>
											{product.stock > 0
												? `${product.stock} in stock`
												: "Out of stock"}
										</p>
									)}

									<button className="add-to-cart-btn">Add to Cart</button>
								</div>
							</div>
						))}
					</div>
				</div>
			)}
		</div>
	);
}

export default App;
