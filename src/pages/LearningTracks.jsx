import { useState } from 'react';
import './LearningTracks.css';

const learningAreas = [
  {
    id: 'programacao',
    name: 'Programação',
    number: '01',
    symbol: '</>',
    description: 'Crie soluções, aplicações e experiências digitais.',
    topics: {
      beginner: ['Lógica de programação', 'HTML e CSS', 'Fundamentos de JavaScript'],
      intermediate: ['Desenvolvimento web', 'JavaScript e React', 'Integração com APIs'],
      advanced: ['Arquitetura de aplicações', 'Desenvolvimento backend', 'Engenharia de software']
    }
  },
  {
    id: 'design',
    name: 'Design',
    number: '02',
    symbol: '◈',
    description: 'Crie experiências visuais e digitais.',
    topics: {
      beginner: [
        'Fundamentos de UX/UI',
        'Design gráfico',
        'Teoria das cores e composição'
      ],
      intermediate: [
        'Prototipagem',
        'Experiência do usuário',
        'Design Systems'
      ],
      advanced: [
        'Pesquisa em UX',
        'Arquitetura da informação',
        'Sistemas de design'
      ]
    }
  },
  {
    id: 'dados',
    name: 'Dados',
    number: '03',
    symbol: '{ }',
    description: 'Explore informações e transforme dados em decisões.',
    topics: {
      beginner: ['Introdução a banco de dados', 'Fundamentos de Excel', 'Lógica de dados'],
      intermediate: ['SQL e análise de dados', 'Visualização de dados', 'Estatística aplicada'],
      advanced: ['Engenharia de dados', 'Ciência de dados', 'Machine Learning']
    }
  },
  {
    id: 'seguranca',
    name: 'Segurança',
    number: '04',
    symbol: '⌑',
    description: 'Conheça práticas para proteger sistemas e informações.',
    topics: {
      beginner: ['Fundamentos de redes', 'Introdução à segurança digital', 'Boas práticas de proteção'],
      intermediate: ['Segurança da informação', 'Redes e infraestrutura', 'Gestão de vulnerabilidades'],
      advanced: ['Cibersegurança avançada', 'Análise de riscos', 'Segurança de aplicações']
    }
  },

  {
    id: 'redes',
    name: 'Redes',
    number: '05',
    symbol: '⌘',
    description: 'Conecte dispositivos, sistemas e infraestrutura.',
    topics: {
      beginner: ['Fundamentos de redes', 'Tipos de conexão', 'Protocolos de comunicação'],
      intermediate: ['Infraestrutura de redes', 'Administração de redes', 'Redes sem fio'],
      advanced: ['Arquitetura de redes', 'Computação em nuvem', 'Infraestrutura e segurança de redes']
    }
  },

  {
    id: 'design-produto',
    name: 'Design de Produto',
    number: '06',
    symbol: '◇',
    description: 'Transforme ideias em produtos reais.',
    topics: {
      beginner: [
        'Fundamentos do Design de Produto',
        'Desenho técnico',
        'Introdução aos materiais'
      ],
      intermediate: [
        'Ergonomia',
        'Prototipagem de produtos',
        'Modelagem tridimensional'
      ],
      advanced: [
        'Desenvolvimento de produtos',
        'Processos de produção',
        'Industrialização e inovação'
      ]
    },
    productDesign: true
  }


];

const learningLevels = [
  {
    name: 'Iniciante',
    value: 'beginner',
    description: 'Para começar do zero e conhecer os fundamentos.'
  },
  {
    name: 'Intermediário',
    value: 'intermediate',
    description: 'Para aprofundar conhecimentos e desenvolver habilidades.'
  },
  {
    name: 'Avançado',
    value: 'advanced',
    description: 'Para explorar conhecimentos específicos e aprofundados.'
  }
];

function LearningTracks({ courses = [] }) {
  const [selectedArea, setSelectedArea] = useState(null);

  const activeArea = learningAreas.find(
    (area) => area.id === selectedArea
  );

  const getAreaCourses = (level) => {
    if (!activeArea) return [];
  
    const normalizeCategory = (value) =>
      String(value || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
  
    return courses.filter((course) => {
      const courseCategories =
        Array.isArray(course.categories) && course.categories.length > 0
          ? course.categories
          : [course.category];
  
      const matchesCategory = courseCategories.some((category) => {
        let normalizedCategory = normalizeCategory(category);
  
        // Compatibilidade com o identificador da área Design de Produto.
        if (normalizedCategory === 'design-de-produto') {
          normalizedCategory = 'design-produto';
        }
  
        return normalizedCategory === activeArea.id;
      });
  
      return course.level === level && matchesCategory;
    });
  };

  const getCertificate = (certificate) => {
    const labels = {
      free: 'Gratuito',
      paid: 'Pago',
      optional: 'Opcional',
      not_informed: 'Não informado'
    };

    return labels[certificate] || 'Não informado';
  };

  const getStatus = (status) => {
    const labels = {
      open: 'Abertas',
      soon: 'Em breve',
      waitlist: 'Lista de espera',
      closed: 'Encerradas',
      not_informed: 'Não informado'
    };

    return labels[status] || 'Não informado';
  };

  return (
    <main className="learning-tracks">

      <section className="tracks-intro">
        <span className="tracks-label">
          SUA JORNADA DE APRENDIZAGEM
        </span>

        <h1>Encontre seu caminho</h1>

        <p>
          A tecnologia oferece diferentes possibilidades.
          Explore as áreas, descubra novos conhecimentos e
          escolha livremente o que deseja aprender.
        </p>
      </section>

      <section className="circuit-section">

        <div className="circuit-heading">
          <span className="tracks-label">MAPA DE CONHECIMENTO</span>
          <h2>Explore as conexões</h2>
          <p>
            Selecione uma área para descobrir seus caminhos de aprendizagem.
          </p>
        </div>

        <div className="circuit-map">

          <svg
            className="circuit-lines"
            viewBox="0 0 800 650"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path className="circuit-path" d="M400 325 H210 V90 H125" />
            <path className="circuit-path" d="M400 325 H590 V90 H675" />
            <path className="circuit-path" d="M400 325 H210 V560 H125" />
            <path className="circuit-path" d="M400 325 H590 V560 H675" />
            <path className="circuit-path" d="M400 325 V90" />
            <path className="circuit-path" d="M400 325 V560" />
            <path className="circuit-path" d="M400 325 H125" />

            <circle className="circuit-pulse pulse-seven" r="5">
            <animateMotion
              dur="4.7s"
              repeatCount="indefinite"
              path="M400 325 H125"
            />
            </circle>
            <circle className="circuit-pulse pulse-one" r="5">

              <animateMotion
                dur="4s"
                repeatCount="indefinite"
                path="M400 325 H210 V90 H125"
              />
            </circle>

            <circle className="circuit-pulse pulse-two" r="5">
              <animateMotion
                dur="4.5s"
                repeatCount="indefinite"
                path="M400 325 H590 V90 H675"
              />
            </circle>

            <circle className="circuit-pulse pulse-three" r="5">
              <animateMotion
                dur="5s"
                repeatCount="indefinite"
                path="M400 325 H210 V560 H125"
              />
            </circle>

            <circle className="circuit-pulse pulse-four" r="5">
              <animateMotion
                dur="4.8s"
                repeatCount="indefinite"
                path="M400 325 H590 V560 H675"
              />
            </circle>

            <circle className="circuit-pulse pulse-five" r="5">
              <animateMotion
                dur="4.2s"
                repeatCount="indefinite"
                path="M400 325 V90"
              />
            </circle>

            <circle className="circuit-pulse pulse-six" r="5">
              <animateMotion
                dur="4.6s"
                repeatCount="indefinite"
                path="M400 325 V560"
              />
            </circle>
          </svg>

          <div className="circuit-core" aria-label="Núcleo de conexões">
            <span className="core-center-dot"></span>
          </div>

          {learningAreas.map((area, index) => (
            <button
              type="button"
              key={area.id}
              className={`circuit-node node-${index + 1} ${
                selectedArea === area.id ? 'selected' : ''
              }`}
              onClick={() => setSelectedArea(
                selectedArea === area.id ? null : area.id
              )}
              aria-pressed={selectedArea === area.id}
            >
              <span className="node-number">{area.number}</span>
              <span className="node-symbol">{area.symbol}</span>
              <strong>{area.name}</strong>
              <span className="node-description">{area.description}</span>
              {area.productDesign && (
                <span className="product-design-tag">
                  Design de Produto
                </span>
              )}
            </button>
          ))}

        </div>

        <p className="circuit-hint">
          <span className="hint-dot" />
          Clique em uma área para explorar seu caminho.
        </p>

      </section>

      {activeArea && (
        <section className="selected-area-content" aria-live="polite">

          <div className="selected-area-heading">
            <div>
              <span className="tracks-label">
                ÁREA SELECIONADA
              </span>
              <h2>{activeArea.name}</h2>
              <p>{activeArea.description}</p>
            </div>

            <button
              type="button"
              className="clear-area-button"
              onClick={() => setSelectedArea(null)}
            >
              Ver mapa completo
            </button>
          </div>

          {activeArea.productDesign && (
            <div className="product-design-panel">
              <span className="product-design-icon">◈</span>
              <div>
                <strong>Design de Produto</strong>
                <p>
                  Explore pesquisa, ergonomia, materiais, prototipagem,
                  desenvolvimento de produtos e processos de produção.
                </p>
              </div>
            </div>
          )}

          <div className="tracks-levels-heading">
            <h3>Conhecimentos por nível</h3>
            <p>
              Os níveis são referências para orientar sua descoberta.
              Você não precisa seguir uma ordem.
            </p>
          </div>

          <div className="tracks-levels">
            {learningLevels.map((level) => {
              const levelCourses = getAreaCourses(level.value);

              return (
                <article className="track-level-card" key={level.value}>

                  <span className="level-indicator">
                    {level.value === 'beginner'
                      ? '01'
                      : level.value === 'intermediate'
                        ? '02'
                        : '03'}
                  </span>

                  <h3>{level.name}</h3>
                  <p>{level.description}</p>

                  <h4>O que você pode aprender</h4>

                  <ul className="area-topics">
                    {activeArea.topics[level.value].map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>

                  <h4>Cursos disponíveis</h4>

                  {levelCourses.length > 0 ? (
                    <div className="level-courses">
                      {levelCourses.map((course) => (
                        <div className="track-course" key={course.id}>

                          <strong>{course.title}</strong>

                          <p className="course-institution">
                            {course.institution}
                          </p>

                          <div className="course-details">
                            <span>
                              Modalidade: {course.modality || 'Não informada'}
                            </span>

                            <span>
                              Certificado: {getCertificate(course.certificate)}
                            </span>

                            <span className={`course-status status-${course.status}`}>
                              Inscrições: {getStatus(course.status)}
                            </span>
                          </div>

                          <p className="course-verified">
                            Última verificação: {
                              course.lastVerifiedAt
                                ? course.lastVerifiedAt.split('-').reverse().join('/')
                                : 'Não informada'
                            }
                          </p>

                          {course.enrollmentUrl ? (
                            <a
                              href={course.enrollmentUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="course-link"
                            >
                              Acessar curso
                            </a>
                          ) : (
                            <span className="course-unavailable">
                              Link não informado
                            </span>
                          )}

                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-level">
                      <strong>Novas oportunidades em breve!</strong>
                      <p>
                        Ainda não há cursos cadastrados para esta área
                        e nível. Estamos trabalhando para ampliar as opções.
                      </p>
                    </div>
                  )}

                </article>
              );
            })}
          </div>
        </section>
      )}

    </main>
  );
}

export default LearningTracks;
