import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="flex justify-between items-center py-8">
      <Link to="/" className="font-serif text-4xl font-semibold text-text-dark tracking-tight">
        MindFul
      </Link>
      
      <nav className="hidden md:flex gap-6 items-center">
        <Link 
          to="/login"
          className="text-text-dark px-4 py-2 rounded-full font-medium transition-colors cursor-pointer hover:bg-secondary inline-block"
        >
          Login
        </Link>
        <Link 
          to="/signup"
          className="bg-primary text-white px-6 py-2.5 rounded-full font-medium transition-all cursor-pointer shadow-[0_4px_14px_rgba(140,179,140,0.3)] hover:bg-primary-hover hover:-translate-y-px hover:shadow-[0_6px_20px_rgba(140,179,140,0.4)] inline-block"
        >
          Sign up
        </Link>
      </nav>
    </header>
  );
}
