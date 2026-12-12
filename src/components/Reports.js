import { PRODUCTS } from '../data/products';
import { UNITS_SOLD } from '../data/sales';
import './Reports.css';

const REVENUE = PRODUCTS.map((product) => ({
  id: product.id,
  name: product.name,
  revenue: product.price * (UNITS_SOLD[product.id] ?? 0),
}));

const MAX_REVENUE = Math.max(...REVENUE.map((row) => row.revenue), 1);

export default function Reports() {
  return (
    <>
      <h1>Reports</h1>
      <section className="report-card" aria-labelledby="revenue-title">
        <h2 id="revenue-title" className="report-title">
          Revenue by product 1
        </h2>
        <ul className="bar-chart">
          {REVENUE.map((row) => (
            <li key={row.id} className="bar-row">
              <span className="bar-label">{row.name}</span>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{ width: `${(row.revenue / MAX_REVENUE) * 100}%` }}
                />
              </div>
              <span className="bar-value">₹{row.revenue.toLocaleString('en-IN')}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
