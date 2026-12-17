
import './CategorySection.css';

const categories = [
  {
    id: 1,
    name: 'Programação',
    description: 'Desenvolvimento e lógica',
    icon: '</>',
    value: 'programacao'
  },
  {
    id: 2,
    name: 'Design',
    description: 'UX, UI e criatividade',
    icon: '✦',
    value: 'design'
  },
  {
    id: 3,
    name: 'Dados',
    description: 'Banco de dados e análise',
    icon: '⌘',
    value: 'dados'
  },
  {
    id: 4,
    name: 'Segurança',
    description: 'Redes e cibersegurança',
    icon: '◈',
    value: 'seguranca'
  },
  {
    id: 5,
    name: 'Design de Produto',
    description: 'Produtos, materiais e prototipagem',
    icon: '◇',
    value: 'design-produto'
  },
  {
    id: 6,
    name: 'Inteligência Artificial',
    description: 'IA generativa e Machine Learning',
    icon: '✧',
    value: 'inteligencia-artificial'
  }
];
function CategorySection({ onSelectCategory, selectedCategory }) {
  return (
    <section className="category-section" id="categorias">
      <h2>Explore por categoria</h2>

      <p>
        Encontre oportunidades na área que mais combina com você.
      </p>

      <div className="category-grid">

        <button
          type="button"
          className={`category-card ${
            selectedCategory === null ? 'selected' : ''
          }`}
          onClick={() => onSelectCategory(null)}
        >
          <span className="category-icon">✦</span>
          <h3>Todas as categorias</h3>
          <p>Explore todas as oportunidades disponíveis</p>
        </button>

        {categories.map((category) => (
          <button
            type="button"
            className={`category-card ${
              selectedCategory === category.value ? 'selected' : ''
            }`}
            key={category.id}
            onClick={() => onSelectCategory(category.value)}
          >
            <span className="category-icon">{category.icon}</span>
            <h3>{category.name}</h3>
            <p>{category.description}</p>
          </button>
        ))}
      </div>
    </section>
  );
}

export default CategorySection;