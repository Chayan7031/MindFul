import {Link} from "react-router-dom"

export default function Home() {
  return (
    <main className="flex-1 flex flex-col justify-center items-center text-center py-16 max-w-3xl mx-auto min-h-[calc(100vh-120px)]">
      <h1 className="font-serif text-5xl md:text-6xl font-normal text-text-dark mb-6 leading-tight tracking-tight">
        Understand your mind. Begin your journey to well-being
      </h1>
      <p className="text-lg md:text-xl text-text-light mb-12 max-w-2xl leading-relaxed">
        Discover personalised insights and support for Teens, Couples, and individuals through empathetic guidance.
      </p>
      
      {/* Mobile-only Assessment Button */}
      <Link 
        to="/phase"
        className="md:hidden inline-block bg-primary text-white text-lg px-8 py-3.5 rounded-full font-medium transition-all cursor-pointer shadow-[0_4px_14px_rgba(140,179,140,0.3)] tracking-wide hover:bg-primary-hover active:-translate-y-0.5"
      >
        Know your mental health
      </Link>
    </main>
  );
}
