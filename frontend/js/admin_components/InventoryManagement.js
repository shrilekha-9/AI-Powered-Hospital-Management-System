async function renderInventoryManagement() {
    let html = `
        <div class="admin-content">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h2 style="margin: 0;">Inventory Management</h2>
                <div style="display: flex; gap: 1rem;">
                    <button class="admin-btn admin-btn-outline"><i class="fas fa-barcode"></i> Scan Barcode</button>
                    <button class="admin-btn admin-btn-primary" onclick="alert('Feature coming soon')"><i class="fas fa-plus"></i> Add Item</button>
                </div>
            </div>

            <div class="admin-glass-card" style="padding: 0; overflow: hidden;">
                <table class="admin-table">
                    <thead>
                        <tr>
                            <th>Item Name</th>
                            <th>Category</th>
                            <th>Stock Level</th>
                            <th>Status</th>
                            <th>Expiry Alerts</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style="font-weight: 600;">Paracetamol 500mg</td>
                            <td>Medicine</td>
                            <td><span style="color: var(--admin-danger); font-weight: bold;">150</span> / 5000</td>
                            <td><span class="admin-badge admin-badge-danger">Low Stock</span></td>
                            <td><span class="text-secondary">-</span></td>
                            <td><button class="admin-btn admin-btn-outline" style="padding: 0.2rem 0.5rem; font-size: 0.8rem;" title="Order"><i class="fas fa-shopping-cart"></i></button></td>
                        </tr>
                        <tr>
                            <td style="font-weight: 600;">N95 Masks</td>
                            <td>Equipment</td>
                            <td>3200 / 5000</td>
                            <td><span class="admin-badge admin-badge-success">In Stock</span></td>
                            <td><span class="text-secondary">-</span></td>
                            <td><button class="admin-btn admin-btn-outline" style="padding: 0.2rem 0.5rem; font-size: 0.8rem;" title="Order"><i class="fas fa-shopping-cart"></i></button></td>
                        </tr>
                        <tr>
                            <td style="font-weight: 600;">Amoxicillin 250mg</td>
                            <td>Medicine</td>
                            <td>450 / 1000</td>
                            <td><span class="admin-badge admin-badge-success">In Stock</span></td>
                            <td><span style="color: var(--admin-warning);"><i class="fas fa-exclamation-triangle"></i> Expiring in 2 months</span></td>
                            <td><button class="admin-btn admin-btn-outline" style="padding: 0.2rem 0.5rem; font-size: 0.8rem;" title="Order"><i class="fas fa-shopping-cart"></i></button></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `;

    return html;
}
