import { mockProducts } from '@rachnakala/common/api/mock';
import useAuth from '@rachnakala/common/hooks/useAuth';
import { Button } from '@rachnakala/common/components/Button';

export default function Home() {
  const { user, login, logout } = useAuth();

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold text-primary mb-4">STORE FRONT</h1>

      <div className="mb-8">
        {user ? (
          <div>
            <p>
              Welcome, <strong>{user.email}</strong>
            </p>
            <Button onClick={() => logout()} variant="ghost">
              Logout
            </Button>
          </div>
        ) : (
          <Button onClick={() => login('demo@rachnakala.shop', 'password')}>Login as Demo User</Button>
        )}
      </div>

      <h2 className="text-2xl font-semibold mb-4">Mock Products (10)</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {mockProducts.slice(0, 3).map((p) => (
          <div key={p.id} className="border p-4 rounded-lg">
            <h3 className="font-medium">{p.name}</h3>
            <p className="text-success">₹{p.price}</p>
            <p className="text-sm text-neutral">Stock: {p.inventoryCount}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
