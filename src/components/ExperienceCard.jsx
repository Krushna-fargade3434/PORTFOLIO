function ExperienceCard({ item }) {
  const isActive = item.status === 'Active';

  return (
    <div className="card p-5 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <p className="text-card-heading" style={{ color: 'var(--text-primary)' }}>
            {item.title}
          </p>
          <p className="text-small mt-0.5 font-medium" style={{ color: 'var(--accent)' }}>
            {item.org}
          </p>
        </div>
        <span
          className="badge shrink-0"
          style={{
            color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
            borderColor: isActive ? 'var(--accent)' : 'var(--border)',
          }}
        >
          {item.status}
        </span>
      </div>

      {/* Meta */}
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-small" style={{ color: 'var(--text-secondary)' }}>
        <span>📍 {item.location}</span>
        <span>🗓 {item.duration}</span>
      </div>

      {/* Responsibilities */}
      {item.responsibilities?.length > 0 && (
        <ul className="mt-1 space-y-1.5 text-small" style={{ color: 'var(--text-secondary)' }}>
          {item.responsibilities.map((r, i) => (
            <li key={i} className="flex gap-2">
              <span style={{ color: 'var(--accent)', marginTop: '0.25rem', flexShrink: 0 }}>–</span>
              <span>{r}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ExperienceCard;
