export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <h1>Admin Panel</h1>

      <nav>
        <a href="/admin">Dashboard</a>
        <a href="/admin/users">Users</a>
      </nav>

      <main>
        {children}
      </main>
    </section>
  );
}