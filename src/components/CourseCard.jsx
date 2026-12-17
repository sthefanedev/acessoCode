import './CourseCard.css';

const STATUS_LABELS = {
  open: 'Inscrições abertas',
  soon: 'Em breve',
  waitlist: 'Lista de espera',
  closed: 'Inscrições encerradas',
};

const CERTIFICATE_LABELS = {
  free: 'Gratuito',
  paid: 'Pago',
  optional: 'Opcional',
  not_informed: 'Não informado',
};

const LEVEL_LABELS = {
  beginner: 'Iniciante',
  intermediate: 'Intermediário',
  advanced: 'Avançado',
};

function formatDate(value) {
  if (!value) return 'Não informada';

  // Aceita datas no formato YYYY-MM-DD
  // e também YYYY-MM-DD HH:mm:ss.
  const match = String(value).match(/^(\d{4})-(\d{2})-(\d{2})/);

  if (!match) return 'Não informada';

  const [, year, month, day] = match;

  const date = new Date(
    Number(year),
    Number(month) - 1,
    Number(day)
  );

  if (
    date.getFullYear() !== Number(year) ||
    date.getMonth() !== Number(month) - 1 ||
    date.getDate() !== Number(day)
  ) {
    return 'Não informada';
  }

  return date.toLocaleDateString('pt-BR');
}

function CourseCard({ course, isFavorite, onToggleFavorite }) {
  const statusLabel =
    STATUS_LABELS[course.status] ?? 'Não informado';

  const certificateLabel =
    CERTIFICATE_LABELS[course.certificate] ?? 'Não informado';

  const levelLabel =
    LEVEL_LABELS[course.level] ?? 'Não informado';

  return (
    <article className="course-card">

      <button
        type="button"
        className={`course-card__favorite ${isFavorite ? 'is-favorite' : ''}`}
        onClick={() => onToggleFavorite(course.id)}
        aria-pressed={isFavorite}
        aria-label={
          isFavorite
            ? `Remover ${course.title} dos favoritos`
            : `Adicionar ${course.title} aos favoritos`
        }
      >
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill={isFavorite ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
        </svg>
      </button>

      <div className="course-card__badges">
        <span
          className={`course-card__badge course-card__badge--${course.status || 'unknown'}`}
        >
          {statusLabel}
        </span>

        <span
          className={`course-card__badge course-card__badge--certificate-${course.certificate || 'unknown'}`}
        >
          Certificado: {certificateLabel}
        </span>
      </div>

      <h2 className="course-card__title">
        {course.title}
      </h2>

      <p className="course-card__institution">
        {course.institution}
      </p>

      <div className="course-card__details">

        <p>
          <strong>Carga horária:</strong>{' '}
          {course.workload
            ? `${course.workload} horas`
            : 'Não informada'}
        </p>

        <p>
          <strong>Modalidade:</strong>{' '}
          {course.modality || 'Não informada'}
        </p>

        <p>
          <strong>Nível:</strong> {levelLabel}
        </p>

      </div>

      <p className="course-card__date">
        Verificado em: {formatDate(course.lastVerifiedAt)}
      </p>

      {course.enrollmentUrl ? (
        <a
          className="course-card__link"
          href={course.enrollmentUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ver página oficial de ${course.title} (abre em nova aba)`}
        >
          Ver página oficial
        </a>
      ) : (
        <p className="course-card__unavailable">
          Link oficial não disponível
        </p>
      )}

    </article>
  );
}

export default CourseCard;