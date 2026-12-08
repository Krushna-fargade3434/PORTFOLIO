function ProjectCard({ project, featured = false }) {
  return (
    <article
      className="card flex flex-col h-full overflow-hidden group"
      aria-label={`${project.title} project`}
    >
      {/* Image */}
      <div
        className="relative overflow-hidden"
        style={{ aspectRatio: '16/9', background: 'var(--card-bg-alt)' }}
      >
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          loading="lazy"
          width={900}
          height={506}
          onError={(e) => { e.target.style.display = 'none'; }}
        />
        {featured && (
          <span
            className="absolute top-3 left-3 text-xs font-semibold px-2 py-1 rounded"
            style={{ background: 'var(--accent)', color: '#fff' }}
          >
            Featured
          </span>
        )}
        {project.category && (
          <span
            className="absolute bottom-3 right-3 text-xs px-2 py-1 rounded"
            style={{ background: 'rgba(0,0,0,0.55)', color: '#fff', backdropFilter: 'blur(4px)' }}
          >
            {project.category}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 gap-3">
        <h3 className="text-card-heading" style={{ color: 'var(--text-primary)' }}>
          {project.title}
        </h3>
        <p className="text-small flex-1" style={{ color: 'var(--text-secondary)', lineHeight: '1.65' }}>
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span key={t} className="badge">{t}</span>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
              style={{ fontSize: '0.8rem', padding: '0.45rem 1rem' }}
            >
              Live Demo ↗
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
              style={{ fontSize: '0.8rem', padding: '0.45rem 1rem' }}
            >
              GitHub ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
