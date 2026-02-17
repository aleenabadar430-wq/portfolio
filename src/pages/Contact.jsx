function Contact() {
  return (
    <section className="min-h-screen pt-32 pb-20 px-6 bg-slate-50 flex flex-col items-center">
      <div className="max-w-2xl w-full text-center">
        <span className="text-emerald-600 font-semibold tracking-wide uppercase text-sm mb-4 block">
          Get in Touch
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8">
          Let's work together.
        </h2>
        <p className="text-xl text-slate-600 mb-12 leading-relaxed">
          I'm currently available for freelance work and full-time positions.
          If you have a project that needs some creative touch, or just want to verify my code, say hi!
        </p>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 max-w-lg mx-auto transform hover:-translate-y-1 transition-all duration-300">
          <p className="text-slate-500 mb-2 font-medium">Send me an email</p>
          <a
            href="mailto:aleena@gmail.com"
            className="text-2xl md:text-3xl font-bold text-slate-900 hover:text-emerald-600 transition-colors flex justify-center items-center gap-2"
          >
            aleenabadar430@gmail.com
            <span className="text-xl">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact
