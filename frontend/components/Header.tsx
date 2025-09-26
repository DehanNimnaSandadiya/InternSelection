import Link from 'next/link';
import { useAuth } from '../context/AuthContext';
import Button from './ui/Button';

export default function Header() {
  const { token, logout } = useAuth();
  return (
    <header className="border-b border-border bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="h-7 w-7 rounded-lg bg-primary flex items-center justify-center">
            <div className="h-3 w-3 rounded bg-primary-foreground" />
          </div>
          <span className="font-mono text-base font-semibold tracking-tight">NovaVantix</span>
        </Link>
        <nav className="flex items-center gap-3">
          {token ? (
            <Button variant="secondary" size="sm" onClick={logout}>Logout</Button>
          ) : (
            <Link href="/login">
              <Button size="sm">Login</Button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
