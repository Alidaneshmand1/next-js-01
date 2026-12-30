export default async function ProductsPage() {
  await new Promise((resolve) => setTimeout(resolve, 3000));

  return (
    <div>
      <h1>Products Page</h1>
      <p>Products loaded successfully!</p>
    </div>
  );
}