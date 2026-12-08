function EducationCard({ edu, isLatest = false }) {
  return (
    <div
      className="card p-5 flex flex-col gap-1"
      style={isLatest ? { borderColor: 'var(--accent)' } : {}}
    >
      <div className="flex items-start justify-between gap-2 flex-wrap">
        <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
          {edu.degree}
        </p>
        {isLatest && (
          <span className="badge" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>
            Pursuing
          </span>
        )}
      </div>
      <p className="text-small" style={{ color: 'var(--accent)' }}>
        {edu.institution}
      </p>
      <p className="text-small" style={{ color: 'var(--text-secondary)' }}>
        {edu.duration} &nbsp;·&nbsp; {edu.score}
      </p>
    </div>
  );
}

export default EducationCard;
