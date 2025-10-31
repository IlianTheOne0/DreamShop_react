import { useState, useMemo } from 'react';

import '../styles/DreamShop.css';

function DreamShop()
{
	const products =
	[
		{ id: 1, name: "Laptop", price: 25000, inStock: true },
		{ id: 2, name: "Smartphone", price: 15000, inStock: false },
		{ id: 3, name: "Tablet", price: 2000, inStock: true }
	];

	const [showInStock, setShowInStock] = useState(false);

	const productsToDisplay = useMemo
	(
		() => 
		{
			return [...products]
				.filter(product => { return showInStock ? product.inStock : true; })
				.sort((a, b) => a.price - b.price);
		}, [showInStock]
	);

	return (
		<div className='list-container'>
			<h2 className="list-title">Product List</h2>

			<label className='in_stock_filter-label'><input type="checkbox" id="in-stock-filter" checked={showInStock} onChange={event => setShowInStock(event.target.checked)} />Show In-Stock Only</label>

			{
				productsToDisplay.length === 0 ?
				(
					<p className='empty-storage'>No products available</p>
				)
				:
				(
					<ul className="list">
						{
							productsToDisplay.map
							(
								product =>
								(
									<li key={product.id} className={`list-item ${product.inStock ? '' : 'out-of-stock'}`}>
										{product.name}
										<div>{product.inStock ? `$${product.price}` : 'Out of Stock'}</div>
									</li>
								)
							)
						}
					</ul>
				)
			}

			<hr/>

			<div className="cart-summary">
				<div className="cart-info">
					{
						products.length === 0 ?
						(
							<p className='empty-storage'>Storage is empty</p>
						)
						:
						(
							<p>Items in storage: {products.length}</p>
						)
					}
				</div>
			</div>
		</div>
	);
}

export default DreamShop;