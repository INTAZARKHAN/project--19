export default function Home() {
  return (
    <section className="flex flex-col md:flex-row items-center gap-12">
      {/* Left Side */}
      <div className="flex-1 space-y-6">
        <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
          Hello, I’m <span className="text-blue-600">Intazar Khan</span>
        </h1>
        <p className="text-lg text-gray-700">
          I create professional, scalable websites using Next.js, TailwindCSS,
          and TypeScript. Trusted structure recommended for multinational
          companies and freelance projects on Fiverr/Upwork.
        </p>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
          Explore Services
        </button>
      </div>

      {/* Right Side Image */}
      <div className="flex-1">
        <img
          src="/khan.jpg"   // ✅ apni image `public/` folder me rakho
          alt="Intazar Khan"
          className="rounded-2xl shadow-lg w-full max-w-md mx-auto"
        />
      </div>
    </section>
  );
}
