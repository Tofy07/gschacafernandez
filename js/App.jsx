const profile = {
  name: 'Gustavo Chaca Fernandez',
  role: 'Desarrollador de Software',
  student: 'Estudiante en IFTS N° 29',
  location: 'Monte Grande, Buenos Aires (Zona Sur)',
  focus: 'Enfocado en desarrollo web, con disponibilidad para pasantías o primeras experiencias IT.',
  email: 'gschacafernandez@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gustavo-chaca/',
  github: 'https://github.com/Tofy07',
};

const stack = [
  {
    title: 'Lenguajes de programación',
    items: ['PHP', 'Python', 'JavaScript'],
  },
  {
    title: 'Frontend',
    items: ['HTML5', 'CSS3', 'React', 'Responsive Design', 'JavaScript'],
  },
  {
    title: 'Backend',
    items: ['PHP', 'SQL', 'MySQL', 'APIs REST'],
  },
  {
    title: 'Herramientas y entornos',
    items: ['Git', 'GitHub', 'GitHub Pages', 'Testing QA', 'IA generativa / Prompts', 'Linux', 'VS Code'],
  },
];

const education = [
  {
    title: 'Tecnicatura Superior en Desarrollo de Software (2026 – Actualidad)',
    detail: 'IFTS N° 29 · En curso. Formación en programación, lógica computacional, análisis matemático y bases de datos.',
  },
  {
    title: 'Cursos y certificaciones (2026)',
    detail: 'Talento Tech (Agencia de Habilidades para el Futuro, GCBA): Front-End JS, Testing QA, Iniciación a la Programación con Python e Introducción a la IA. Desarrollo web con PHP.',
  },
  {
    title: 'Secundaria técnica',
    detail: 'Título en Informática de Bienes y Servicios. Base en HTML, CSS, Visual Basic y C/C++.',
  },
];

const projects = [
  {
    title: 'Inventario de productos',
    category: 'Web App · En Desarrollo',
    description:
      'Aplicación para gestionar el stock de un negocio mediante escaneo de códigos de barra o QR. Permite consultar productos en una base de datos o registrarlos manualmente (cantidad, precio y proveedor opcional), además de editar, eliminar, imprimir o exportar el listado a Excel y PDF.',
    tech: ['HTML5', 'CSS3', 'AJAX','JavaScript', 'API REST',],
    emoji: '📊',
    image: './img/lectorCodigo.jpg',
  },
  {
    title: 'Tienda de confianza',
    category: 'MARKETPLACE SOCIAL · En Desarrollo',
    description:
      'Plataforma de compraventa basada en una red de confianza. Permite vincular contactos del celular para descubrir las tiendas de tus amigos, ver qué venden y consultar sus recomendaciones, además de comprar a otros usuarios o personas con amigos en común.',
    tech: ['HTML5', 'CSS3', 'javascript', 'API REST', 'MySQL',],
    emoji: '🛒',
    image: './img/venta_directa.webp',
    imageFit: 'cover',
  },
  {
    title: 'Tracker de películas y series',
    category: 'ENTRETENIMIENTO · En Desarrollo',
    description:
      'Plataforma web para seguir estrenos de películas y nuevos episodios de series según la fecha y el horario local de cada país. Permitirá marcar series en seguimiento y recibir alertas antes de cada lanzamiento.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'API REST', 'MySQL',],
    emoji: '✅',
    image: './img/celular.jpeg',
    imageFit: 'cover',
  },
];

const contactLinks = [
  { label: 'LinkedIn', value: 'https://www.linkedin.com/in/gustavo-chaca/', href: profile.linkedin, icon: 'in' },
  { label: 'GitHub', value: 'https://github.com/Tofy07', href: profile.github, icon: 'gh' },
  { label: 'Correo', value: profile.email, href: `mailto:${profile.email}`, icon: '✉' },
];

const App = () => {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [showScrollTop, setShowScrollTop] = React.useState(false);

  React.useEffect(() => {
    const updateScrollTopVisibility = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', updateScrollTopVisibility, { passive: true });
    updateScrollTopVisibility();

    return () => {
      window.removeEventListener('scroll', updateScrollTopVisibility);
    };
  }, []);

  return (
    <>
    <header className="topbar">
      <div className="topbar__inner">
        <a href="#inicio" className="brand" aria-label="Inicio">
          <span className="brand__mark">GC</span>
          <span>GCF</span>
        </a>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
        </button>

        <nav
          id="main-navigation"
          className={`nav${menuOpen ? ' nav--open' : ''}`}
          aria-label="Navegación principal"
          onClick={() => setMenuOpen(false)}
        >
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#formacion">Formación</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#contacto" className="button">Hablemos</a>
        </nav>
      </div>
    </header>

    <main className="page-shell">
      <section id="inicio" className="hero">
        <div>
          <span className="eyebrow">Disponible para proyectos</span>
          <h1>
            Hola, soy <span className="gradient-text">{profile.name}</span>
          </h1>
          <p className="profile-subtitle">
            <strong>{profile.role}</strong>
            <span>{profile.student}. {profile.focus}</span>
          </p>
          {/* <p className="lead">
            Desarrollo soluciones web modernas con buenas prácticas y una mentalidad
            orientada a aprender, crear y entregar valor.
          </p> */}

          <div className="cta-row">
            <a href="#contacto" className="button button--primary">Contáctame</a>
            <a href="#sobre-mi" className="button button--secondary">Ver más</a>
          </div>

          <div className="mini-stats">
            <div className="mini-stats__item">
              <strong>+2</strong>
              <span>Años de aprendizaje</span>
            </div>
            <div className="mini-stats__item">
              <strong>5+</strong>
              <span>Cursos y formación</span>
            </div>
            <div className="mini-stats__item">
              <strong>1</strong>
              <span>Ruta profesional en progreso</span>
            </div>
          </div>
        </div>

        <aside className="profile-card" aria-label="Perfil profesional">
          <div className="avatar">
            <img src="./img/foto.jpg" alt="Gustavo Chaca Fernandez" />
          </div>
          <div className="badge-row">
            <span className="badge">{profile.role}</span>
            <span className="badge">{profile.location}</span>
          </div>
        </aside>
      </section>

      <section id="sobre-mi" className="section">
        <div className="section-header">
          <h2>Sobre mí</h2>
          <p>Resumen profesional</p>
        </div>

        <div>
          <div className="panel about-copy">
            <p>
              Soy estudiante de la Tecnicatura Superior en Desarrollo de Software
               en el IFTS N° 29, con foco en el desarrollo web y en construir
                aplicaciones prácticas, claras y funcionales. Mi base comenzó
                 en la secundaria técnica en informática y hoy la sigo ampliando
                  con proyectos propios.
            </p>
            <p>
              Me capacité en desarrollo web (PHP, HTML, CSS y JavaScript), 
              Python, Testing QA e Introducción a la IA. Busco sumar mi 
              primera experiencia o pasantía en IT para seguir aprendiendo
               en equipo y aportar en proyectos reales.
            </p>

            <div className="stack-grid">
              {stack.map((group) => (
                <div key={group.title} className="stack-card">
                  <h3>{group.title}</h3>
                  <div className="stack-items">
                    {group.items.map((item) => (
                      <span key={item} className="chip">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      <section id="formacion" className="section">
        <div className="section-header">
          <h2>Formación</h2>
          <p>Trayectoria académica y formación complementaria</p>
        </div>

        <div className="panel timeline">
          {education.map((item) => (
            <div key={item.title} className="timeline-item">
              <strong>{item.title}</strong>
              <span>{item.detail}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="proyectos" className="section">
        <div className="section-header">
          <h2>Proyectos</h2>
          <p>Proyectos en desarrollo</p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.title} className="project-card">
              <div className="project-cover">
                {project.image ? (
                  <img
                    className={project.imageFit === 'cover' ? 'project-cover__image--cover' : ''}
                    src={project.image}
                    alt={project.title}
                  />
                ) : (
                  project.emoji
                )}
              </div>
              <div className="project-body">
                <span className="project-tag">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="contacto" className="section contact">
        <div className="section-header">
          <h2>Contacto</h2>
          <p>Podés comunicarte conmigo por cualquiera de estas vías</p>
        </div>

        <div className="contact-box">
          {contactLinks.map((item) => (
            <div key={item.label} className="contact-card">
              <div className="icon">{item.icon}</div>
              <strong>{item.label}</strong>
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                {item.value}
              </a>
            </div>
          ))}
        </div>
      </section>
    </main>

    <footer>
      © {new Date().getFullYear()} {profile.name}. Todos los derechos reservados.
    </footer>
    {showScrollTop && (
      <button
        className="back-to-top"
        type="button"
        aria-label="Volver al inicio"
        title="Volver al inicio"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑
      </button>
    )}
    </>
  );
};
