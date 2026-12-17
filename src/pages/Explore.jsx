import { useState } from 'react';
import CourseCard from '../components/CourseCard';
import './Explore.css';

function Explore({ courses, favorites, onToggleFavorite }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModality, setSelectedModality] = useState('Todas');
  const [selectedCertificate, setSelectedCertificate] = useState('Todas');
  const [selectedStatus, setSelectedStatus] = useState('Todas');
  const [selectedLevel, setSelectedLevel] = useState('Todas');
  const [selectedSort, setSelectedSort] = useState('recent');
  const [showFavorites, setShowFavorites] = useState(false);

  // 1. FILTRAGEM DOS CURSOS
  const filteredCourses = courses.filter((course) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      course.title.toLowerCase().includes(search) ||
      course.institution.toLowerCase().includes(search);

    const matchesModality =
      selectedModality === 'Todas' ||
      course.modality === selectedModality;

    const matchesCertificate =
      selectedCertificate === 'Todas' ||
      course.certificate === selectedCertificate;

    const matchesStatus =
      selectedStatus === 'Todas' ||
      course.status === selectedStatus;

      const matchesLevel =
      selectedLevel === 'Todas' ||
      course.level === selectedLevel;

    const matchesFavorites =
      !showFavorites || favorites.includes(course.id);

    return (
      matchesSearch &&
      matchesModality &&
      matchesCertificate &&
      matchesStatus &&
      matchesLevel &&
      matchesFavorites
    );
  });

  // 2. ORDENAÇÃO DOS CURSOS
  const sortedCourses = [...filteredCourses].sort((a, b) => {
    switch (selectedSort) {
      case 'recent':
        return (
          new Date(b.lastVerifiedAt || 0) -
          new Date(a.lastVerifiedAt || 0)
        );

      case 'open': {
        const statusOrder = {
          open: 1,
          soon: 2,
          waitlist: 3,
          closed: 4,
        };

        return (
          (statusOrder[a.status] || 5) -
          (statusOrder[b.status] || 5)
        );
      }

      case 'level': {
        const levelOrder = {
          beginner: 1,
          intermediate: 2,
          advanced: 3,
        };

        return (
          (levelOrder[a.level] || 5) -
          (levelOrder[b.level] || 5)
        );
      }

      case 'alphabetical':
        return a.title.localeCompare(b.title, 'pt-BR');

      default:
        return 0;
    }
  });

  // 3. CONTAGEM
  const totalCourses = sortedCourses.length;

  const activeFilters = [
    {
      key: 'modality',
      label: 'Modalidade',
      value: selectedModality,
      defaultValue: 'Todas',
      clear: () => setSelectedModality('Todas'),
    },
    {
      key: 'certificate',
      label: 'Certificado',
      value: selectedCertificate,
      defaultValue: 'Todas',
      clear: () => setSelectedCertificate('Todas'),
    },
    {
      key: 'status',
      label: 'Inscrições',
      value: selectedStatus,
      defaultValue: 'Todas',
      clear: () => setSelectedStatus('Todas'),
    },
    {
      key: 'level',
      label: 'Nível',
      value: selectedLevel,
      defaultValue: 'Todas',
      clear: () => setSelectedLevel('Todas'),
    },
  ].filter((filter) => filter.value !== filter.defaultValue);
  

  // 4. LIMPAR FILTROS
  function clearFilters() {
    setSearchTerm('');
    setSelectedModality('Todas');
    setSelectedCertificate('Todas');
    setSelectedStatus('Todas');
    setSelectedLevel('Todas');
    setSelectedSort('recent');
    setShowFavorites(false);
  }

  return (
    <main className="explore-page" id="cursos">
      <h1>Explore oportunidades</h1>

      <p className="explore-description">
        Descubra cursos gratuitos e encontre novas possibilidades
        para o seu futuro.
      </p>

      {/* FILTROS */}
      <div className="filters-row">
        <div className="search-container">
          <label htmlFor="course-search">
            O que você procura?
          </label>

          <input
            id="course-search"
            type="search"
            placeholder="Buscar curso ou instituição..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            aria-label="Buscar cursos por nome ou instituição"
          />
        </div>

        <div className="modality-filter">
          <label htmlFor="modality">Modalidade:</label>

          <select
            id="modality"
            value={selectedModality}
            onChange={(event) => setSelectedModality(event.target.value)}
          >
            <option value="Todas">Todas</option>
            <option value="Online">Online</option>
            <option value="Presencial">Presencial</option>
            <option value="Híbrido">Híbrido</option>
          </select>
        </div>

        <div className="certificate-filter">
          <label htmlFor="certificate">Certificado:</label>

          <select
            id="certificate"
            value={selectedCertificate}
            onChange={(event) => setSelectedCertificate(event.target.value)}
          >
            <option value="Todas">Todos</option>
            <option value="free">Gratuito</option>
            <option value="paid">Pago</option>
            <option value="not_informed">Não informado</option>
          </select>
        </div>

        <div className="status-filter">
          <label htmlFor="status">Inscrições:</label>

          <select
            id="status"
            value={selectedStatus}
            onChange={(event) => setSelectedStatus(event.target.value)}
          >
            <option value="Todas">Todas</option>
            <option value="open">Inscrições abertas</option>
            <option value="soon">Em breve</option>
            <option value="closed">Encerradas</option>
          </select>
        </div>

        <div className="level-filter">
          <label htmlFor="level">Nível:</label>

          <select
            id="level"
            value={selectedLevel}
            onChange={(event) => setSelectedLevel(event.target.value)}
          >
            <option value="Todas">Todos os níveis</option>
            <option value="beginner">Iniciante</option>
            <option value="intermediate">Intermediário</option>
            <option value="advanced">Avançado</option>
          </select>
      </div>


        <div className="sort-filter">
          <label htmlFor="sort-courses">Ordenar por:</label>

          <select
            id="sort-courses"
            value={selectedSort}
            onChange={(event) => setSelectedSort(event.target.value)}
          >
            <option value="recent">Mais recentes</option>
            <option value="open">Inscrições abertas</option>
            <option value="level">Menor nível</option>
            <option value="alphabetical">Ordem alfabética</option>
          </select>
        </div>
      </div>

      

      {/* RESULTADOS */}
      <button
        type="button"
        className="favorites-toggle"
        onClick={() => setShowFavorites((current) => !current)}
        aria-pressed={showFavorites}
      >
        {showFavorites
          ? 'Ver todos os cursos'
          : `Meus favoritos (${favorites.length})`}
      </button>

      {activeFilters.length > 0 && (
  <div className="active-filters">
    <span className="active-filters__title">
      Filtros aplicados:
    </span>

    <div className="active-filters__list">
      {activeFilters.map((filter) => (
        <button
          key={filter.key}
          type="button"
          className="active-filter"
          onClick={filter.clear}
          aria-label={`Remover filtro ${filter.label}`}
        >
          {filter.label}: {filter.value}
          <span aria-hidden="true"> ×</span>
        </button>
          ))}
        </div>
      </div>
      )}


      <div className="filter-actions">
        <p className="results-count" aria-live="polite">
          {totalCourses === 1
            ? '1 curso encontrado'
            : `${totalCourses} cursos encontrados`}
        </p>

        <button
          type="button"
          className="clear-filters"
          onClick={clearFilters}
        >
          Limpar filtros
        </button>
      </div>

      {/* CARTÕES */}
      {sortedCourses.length > 0 ? (
        <ul className="course-list">
          {sortedCourses.map((course) => (
            <li key={course.id}>
              <CourseCard
                course={course}
                isFavorite={favorites.includes(course.id)}
                onToggleFavorite={onToggleFavorite}
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className="no-results">
          <h2>Nenhum curso encontrado</h2>
          <p>
            Não encontramos oportunidades com esses filtros.
            Tente alterar sua pesquisa.
          </p>
        </div>
      )}
    </main>
  );
}

export default Explore;


