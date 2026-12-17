import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import Explore from './pages/Explore';
import LearningTracks from './pages/LearningTracks';
import Favorites from './pages/Favorites';
import Home from './pages/Home';
import Footer from './components/Footer';
import Header from './components/Header';
import CategorySection from './components/CategorySection';

const API_URL = 'http://localhost/acesso-code-admin/public/api/courses.php';

function App() {
  const [courses, setCourses] = useState([]);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [coursesError, setCoursesError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('acesso-code-favorites')
      ) || [];
    } catch {
      return [];
    }
  });

  // Busca os cursos publicados no banco de dados.
  useEffect(() => {
    let active = true;

    async function loadCourses() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error('Não foi possível consultar a API.');
        }

        const result = await response.json();

        if (!result.success || !Array.isArray(result.data)) {
          throw new Error('Não foi possível carregar os cursos.');
        }

        const formattedCourses = result.data.map((course) => ({
          ...course,
          certificate: course.certificate ?? 'not_informed',
          enrollmentUrl: course.enrollmentUrl ?? '',
        }));

        if (active) {
          setCourses(formattedCourses);
          setCoursesError('');
        }

      } catch (error) {
        console.error('Erro ao carregar cursos:', error);

        if (active) {
          setCoursesError(error.message);
        }

      } finally {
        if (active) {
          setCoursesLoading(false);
        }
      }
    }

    loadCourses();

    return () => {
      active = false;
    };
  }, []);

  // Salva os favoritos no navegador.
  useEffect(() => {
    localStorage.setItem(
      'acesso-code-favorites',
      JSON.stringify(favorites)
    );
  }, [favorites]);

  function toggleFavorite(courseId) {
    setFavorites((currentFavorites) =>
      currentFavorites.includes(courseId)
        ? currentFavorites.filter((id) => id !== courseId)
        : [...currentFavorites, courseId]
    );
  }

  // Filtra os cursos pela categoria selecionada.
  const filteredCourses = selectedCategory
    ? courses.filter((course) => {
        const courseCategories =
          Array.isArray(course.categories) &&
          course.categories.length > 0
            ? course.categories
            : [course.category];

        return courseCategories.some((category) => {
          const normalizedCategory = String(category || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');

          const normalizedSelected = String(selectedCategory)
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');

          return (
            normalizedCategory === normalizedSelected ||
            (normalizedCategory === 'design-de-produto' &&
              normalizedSelected === 'design-produto')
          );
        });
      })
    : courses;

  return (
    <>
      <Header favoritesCount={favorites.length} />

      <div className="data-source-status" role="status">
        {coursesLoading
          ? 'Carregando cursos...'
          : coursesError
            ? 'Não foi possível carregar os cursos.'
            : 'Cursos carregados do banco de dados'}
      </div>

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home courses={courses} />

              <CategorySection
                onSelectCategory={setSelectedCategory}
                selectedCategory={selectedCategory}
              />

              <Explore
                courses={filteredCourses}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
              />
            </>
          }
        />

        <Route
          path="/trilhas"
          element={<LearningTracks courses={courses} />}
        />

        <Route
          path="/favoritos"
          element={
            <Favorites
              courses={courses}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          }
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;