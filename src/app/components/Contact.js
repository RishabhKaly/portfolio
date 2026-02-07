export default function Contact() {
    return (
      <section className="py-24">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>
  
        <p className="mb-4">
          Feel free to reach out! I am always open to new opportunities.
        </p>
  
        <div className="flex gap-6">
          <a href="mailto:rishabh2k2@email.com" className="underline">
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/rishabh-kalyanakumar-532530181/"
            target="_blank"
            className="underline"
          >
            LinkedIn
          </a>
          {/* <a
            href="https://github.com/yourusername"
            target="_blank"
            className="underline"
          >
            GitHub
          </a> */}
        </div>
        <footer className="py-12 text-center text-sm text-gray-500">
              Built with Next.js • Deployed on Vercel
        </footer>
      </section>
    );
  }
  