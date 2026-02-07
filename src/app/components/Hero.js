export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center">
      <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
        Rishabh <span className="text-cyan-400">Kalyanakumar</span>
      </h1>

      <p className="mt-6 text-xl text-gray-400 max-w-2xl">
        Computer Engineer building full-stack systems, and
        ML-powered applications, from low-level hardware signals to
        production-ready software.
      </p>

      <div className="mt-8 flex gap-6">
        <a
          href="#projects"
          className="px-6 py-3 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
        >
          View Projects
        </a>

        <a
          href="/Rishabh_Kalyanakumar_Resume.pdf"
          target="_blank"
          className="px-6 py-3 rounded-xl border border-gray-600 hover:border-cyan-400 transition"
        >
          Resume
        </a>
      </div>
    </section>
  );
}


  