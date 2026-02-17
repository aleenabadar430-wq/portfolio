function Projects() {
  const projects = [
    {
      title: "Travel Booking Web App",
      description: "A comprehensive booking platform built with React and Django. Features include JWT authentication, real-time availability checking, and payment integration.",
      tags: ["React", "Django DRF", "PostgreSQL", "Tailwind"],
      link: "#"
    },
    {
      title: "E-commerce Cosmetic Platform",
      description: "Responsive shopping experience with a custom cart implementation, user dashboard, and admin panel for inventory management.",
      tags: ["React", "Redux", "Node.js", "Stripe"],
      link: "#"
    }
  ]

  return (
    <section className="py-24 px-6 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Featured Projects</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            A selection of my recent work in full-stack development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 hover:-translate-y-1 cursor-pointer"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">
                  {project.title}
                </h3>
                <span className="text-slate-400 group-hover:text-slate-600">↗</span>
              </div>

              <p className="text-slate-600 mb-6 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="px-3 py-1 bg-slate-100 text-slate-600 text-sm font-medium rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
