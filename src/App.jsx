function SearchBar() {
  return (
    <form style={{ display: "flex", flexDirection: "column" }}>
      <input type="text" placeholder="search..." style={{ padding: "8px" }} />
      <label>
        <input type="checkbox" /> Only show products in stock;
      </label>
    </form>
  );
}
function ProductCategoryRow({ category }) {
  return (
    <tr>
      <td colSpan={2}>{category}</td>
    </tr>
  );
}
function ProductRow({ product }) {
  const name = product.stocked ? (
    product.name
  ) : (
    <span style={{ color: "#f09" }}>{product.name}</span>
  );
  return (
    <tr>
      <td>{name}</td>
      <td>{product.price}</td>
    </tr>
  );
  // todo
}
function ProductTable({ product }) {
  const rows = [];
  let lastCategory = null;
  product.forEach((product) => {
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
    <table>
      <thead>
        <tr>
          <td>NAME</td>
          <td>PRICE</td>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  );
  //todo
}
function FilterableProductTable({ product }) {
  return (
    <div style={{ maxWidth: "800px", margin: "20px auto" }}>
      <SearchBar />
      <ProductTable product={product} />
    </div>
  );
  //todo
}
const product = [
  { category: "Fruits", price: "$1", stocked: true, name: "Apple" },
  { category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit" },
  { category: "Fruits", price: "$2", stocked: false, name: "Passionfruit" },
  { category: "Vegetables", price: "$2", stocked: true, name: "Spinach" },
  { category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin" },
  { category: "Vegetables", price: "$1", stocked: true, name: "Peas" },
];
export default function app() {
  return <FilterableProductTable product={product} />;
}
