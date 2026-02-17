import { Link } from "react-router-dom"

function Home() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-3xl animate-fade-in-up">


        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-slate-900 leading-tight">
          Full Stack Developer <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-600">
            Specializing in Scalable Web Apps.
          </span>
        </h1>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-10">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-200"></div>
            <img
              src="https://api.dicebear.com/9.x/avataaars/svg?seed=Aleena&eyebrows=default&eyes=default&mouth=smile"
              alt="Aleena Badar"
              className="relative w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white shadow-lg object-cover bg-slate-100"
            />
          </div>

          <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-lg text-center md:text-left">
            Hi, I'm <span className="font-semibold text-slate-800">Aleena Badar</span>.
            I build high-performance applications using <span className="font-medium text-slate-700">React.js</span>, <span className="font-medium text-slate-700">Django</span>, and <span className="font-medium text-slate-700">PostgreSQL</span>.
            Expertise in creating secure, RESTful APIs and modern, responsive front-end interfaces.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/projects"
            className="px-8 py-3.5 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 hover:-translate-y-1 transition-all shadow-lg shadow-slate-200"
          >
            View Projects
          </Link>

          <Link
            to="/contact"
            className="px-8 py-3.5 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 hover:-translate-y-1 transition-all shadow-lg shadow-slate-200"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Home
