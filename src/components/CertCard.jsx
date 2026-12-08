function CertCard({ cert }) {
  return (
    <a
      href={cert.href}
      target="_blank"
      rel="noreferrer"
      className="card flex items-center justify-between gap-3 p-4"
    >
      <div className="min-w-0">
        <p className="font-medium text-sm truncate" style={{ color: 'var(--text-primary)' }}>
          {cert.title}
        </p>
        <p className="text-small mt-0.5" style={{ color: 'var(--text-secondary)' }}>
          {cert.provider}
        </p>
      </div>
      <span
        className="badge shrink-0"
        style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}
      >
        View ↗
      </span>
    </a>
  );
}

export default CertCard;
