import CourseCard from '../components/CourseCard';
import './Favorites.css';

function Favorites({ courses, favorites, onToggleFavorite }) 
{
  const favoriteCourses = courses.filter((course) =>
    favorites.includes(course.id)
  );

  return (
    <main className="favorites-page">
      <h1>Meus favoritos</h1>

      <p className="favorites-description">
        Seus cursos salvos para consultar quando quiser.
      </p>

      {favoriteCourses.length > 0 ? (
        <>
          <p className="favorites-count">
            {favoriteCourses.length === 1
              ? '1 curso salvo'
              : `${favoriteCourses.length} cursos salvos`}
          </p>

          <ul className="course-list">
            {favoriteCourses.map((course) => (
              <li key={course.id}>
                <CourseCard
                  course={course}
                  isFavorite={true}
                  onToggleFavorite={onToggleFavorite}
                />
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="favorites-empty">
          <h2>Você ainda não salvou nenhum curso</h2>

          <p>
            Explore as oportunidades e clique no coração
            dos cursos que deseja guardar.
          </p>
        </div>
      )}
    </main>
  );
}

export default Favorites;