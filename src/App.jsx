import { useState } from "react";
// ------------Search Bar ------------
function SearchBar({
  inStock,
  filterText,
  onFilterTextChange,
  onStockOnlyChange,
}) {
  return (
    <form style={{ display: "flex", flexDirection: "column" }}>
      <input
        type="text"
        placeholder="search..."
        onChange={(e) => onFilterTextChange(e.target.value)}
        value={filterText}
        style={{ padding: "8px" }}
      />
      <label>
        <input
          type="checkbox"
          onChange={(e) => onStockOnlyChange(e.target.checked)}
          checked={inStock}
        />{" "}
        Only show products in stock;
      </label>
    </form>
  );
}

// ------------Product Catagory Row ------------

function ProductCategoryRow({ category }) {
  return (
    <tr>
      <td colSpan={2} style={{ textAlign: "center", fontWeight: "700" }}>
        {category}
      </td>
    </tr>
  );
}
// ------------Product Row ------------

function ProductRow({ product }) {
  return (
    <tr>
      <td style={{ color: product.stocked ? "black" : "red" }}>
        {product.name}
      </td>
      <td>{product.price}</td>
    </tr>
  );
  // todo
}

/* ------------Product Table --------------- */

function ProductTable({ product, inStock, filterText }) {
  const rows = [];
  let lastCategory = null;
  product.forEach((product) => {
    if (inStock && !product.stocked) {
      return;
    }
    if (product.name.toLowerCase().indexOf(filterText.toLowerCase()) === -1) {
      return;
    }

    if (lastCategory !== product.category) {
      rows.push(
        <ProductCategoryRow
          category={product.category}
          key={product.category}
        />,
      );
    }
    rows.push(<ProductRow product={product} key={product.name} />);
    lastCategory = product.category;
  });
  return (
    <table
      border="1"
      cellPadding="6"
      style={{ marginTop: "12px", width: "300px" }}>
      <thead>
        <tr>
          <td>NAME</td>
          <td>PRICE</td>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  );
}

/* ------------Filterable Product Table--------------------- */
function FilterableProductTable({ product }) {
  const [filterText, setFilterText] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);

  return (
    <div style={{ maxWidth: "800px", margin: "20px auto" }}>
      <SearchBar
        filterText={filterText}
        inStock={inStockOnly}
        onStockOnlyChange={setInStockOnly}
        onFilterTextChange={setFilterText}
      />
      <ProductTable
        product={product}
        filterText={filterText}
        inStock={inStockOnly}
      />
    </div>
  );
  //todo
}

/* -------------------= Products =------------------_ */
const product = [
  { category: "Fruits", price: "$1", stocked: true, name: "Apple" },
  { category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit" },
  { category: "Fruits", price: "$2", stocked: false, name: "Passionfruit" },
  { category: "Vegetables", price: "$2", stocked: true, name: "Spinach" },
  { category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin" },
  { category: "Vegetables", price: "$1", stocked: true, name: "Peas" },
];
export default function App() {
  return <FilterableProductTable product={product} />;
}
