import { useState, useEffect, createContext, useContext, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaMoon, FaSun, FaLinkedin, FaGithub, FaEnvelope, FaWhatsapp, FaLinux, FaJava, FaPython, FaPhp, FaDatabase, FaCode, FaTerminal, FaJs, FaAngular, FaNodeJs, FaGitAlt, FaDocker, FaServer, FaUser, FaBriefcase, FaGraduationCap, FaTools, FaStar, FaHeart, FaPaperPlane, FaCheck } from 'react-icons/fa'
import './App.css'

// Theme context
const ThemeContext = createContext(null)

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('cv-dark-mode')
    return saved ? JSON.parse(saved) : false
  })

  useEffect(() => {
    localStorage.setItem('cv-dark-mode', JSON.stringify(darkMode))
    document.body.classList.toggle('dark', darkMode)
  }, [darkMode])


  // Form state
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [formStatus, setFormStatus] = useState(null) // null | "sending" | "success" | "error"
  const formRef = useRef(null)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    // Basic XSS protection - escape HTML
    const sanitized = value.replace(/</g, "\&lt;").replace(/>/g, "\&gt;")
    setFormData(prev => ({ ...prev, [name]: sanitized }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validate inputs
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus("error")
      return
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setFormStatus("error")
      return
    }

    setFormStatus("sending")

    try {
      // Simulate sending (replace with actual endpoint)
      const mailtoLink = `mailto:Hernan.Peraza.12@gmail.com?subject=${encodeURIComponent(formData.subject || "Contacto desde CV")}&body=${encodeURIComponent(`Nombre: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`; window.location.href = mailtoLink
      
      // Here you would integrate with a service like Formspree, EmailJS, or your own backend
      console.log("Form submitted:", formData)
      
      setFormStatus("success")
      setFormData({ name: '', email: '', subject: '', message: '' })
      
      // Reset status after 3 seconds
      setTimeout(() => setFormStatus(null), 3000)
    } catch (error) {
      console.error("Form error:", error)
      setFormStatus("error")
    }
  }
  const toggleDarkMode = () => setDarkMode(!darkMode)

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
      <div className={`app ${darkMode ? 'dark' : 'light'}`}>
        <ThemeToggle />
        
        {/* Sidebar */}
        <aside className="sidebar">
          <motion.div 
            className="profile-section"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="avatar-container">
              <img src="/images/avatar.jpeg" alt="Daniel H. Peraza" className="avatar" />
              <div className="avatar-glow"></div>
            </div>
            <h1 className="name">Daniel Hernán Peraza Yañez</h1>
            <p className="tagline">Backend Developer • Linux & Systems</p>
            
            <nav className="sidebar-nav">
              <a href="#perfil" className="nav-link active">Perfil Profesional</a>
              <a href="#experiencia" className="nav-link">Experiencia Laboral</a>
              <a href="#estudios" className="nav-link">Estudios</a>
              <a href="#tecnologias" className="nav-link">Tecnologías</a>
              <a href="#logros" className="nav-link">Logros</a>
              <a href="#contacto" className="nav-link">Contacto</a>
            </nav>

            <div className="social-links">
              <a href="https://www.linkedin.com/in/danielperaza12/" target="_blank" rel="noopener noreferrer" className="social-link linkedin">
                <FaLinkedin />
              </a>
              <a href="https://wa.me/525577481186" target="_blank" rel="noopener noreferrer" className="social-link whatsapp">
                <FaWhatsapp />
              </a>
              <a href="https://github.com/wolfstrop" target="_blank" rel="noopener noreferrer" className="social-link github">
                <FaGithub />
              </a>
              <a href="mailto:Hernan.Peraza.12@gmail.com" className="social-link email">
                <FaEnvelope />
              </a>
            </div>

            <p className="location">Ciudad de México</p>
          </motion.div>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          {/* Banner */}
          <section className="banner">
            <img src="/images/banner.gif" alt="Banner" className="banner-img" />
            <div className="banner-overlay"></div>
          </section>

          {/* Perfil Profesional */}
          <section id="perfil" className="section">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">
                <span className="title-icon"><FaUser /></span>
                Perfil Profesional
              </h2>
              <div className="content-card">
                <h3>Daniel H. Peraza | Backend Developer | Linux & Systems</h3>
                <p>
                  Desarrollador backend en formación con experiencia en construcción de sistemas empresariales 
                  reales, diseño de arquitecturas MVC y modelado de bases de datos relacionales complejas. 
                  Interesado en la intersección entre ingeniería de software y creatividad digital, integrando 
                  desarrollo de videojuegos y proyectos interactivos como extensión técnica y experimental.
                </p>
              </div>
            </motion.div>
          </section>

          {/* Experiencia Laboral */}
          <section id="experiencia" className="section">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">
                <span className="title-icon"><FaBriefcase /></span>
                Experiencia Laboral
              </h2>

              <div className="timeline">
                <motion.article 
                  className="experience-card"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="card-header">
                    <div>
                      <h3>Química Franklin S.A.S.</h3>
                      <p className="role">Ingeniero de Software y Líder de Proyectos</p>
                    </div>
                    <span className="date">2025 – Actualidad</span>
                  </div>
                  <ul className="achievements">
                    <li><FaCheck className="check-icon" /> Diseño e implementación de CRM empresarial con Spring Boot bajo arquitectura MVC stateful.</li>
                    <li><FaCheck className="check-icon" /> Modelado de base de datos relacional con múltiples catálogos y relaciones normalizadas.</li>
                    <li><FaCheck className="check-icon" /> Implementación de autenticación basada en roles.</li>
                    <li><FaCheck className="check-icon" /> Coordinación técnica del proyecto.</li>
                  </ul>
                </motion.article>

                <motion.article 
                  className="experience-card"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="card-header">
                    <div>
                      <h3>Centro de Computación FES Cuautitlán UNAM</h3>
                      <p className="role">Desarrollo de Software</p>
                    </div>
                    <span className="date">Agosto 2025 – Febrero 2026</span>
                  </div>
                  <ul className="achievements">
                    <li><FaCheck className="check-icon" /> Apoyo en desarrollo y mantenimiento de aplicaciones internas.</li>
                    <li><FaCheck className="check-icon" /> Soporte técnico y mejora de procesos digitales.</li>
                    <li><FaCheck className="check-icon" /> Documentación de herramientas utilizadas en el centro.</li>
                  </ul>
                </motion.article>

                <motion.article 
                  className="experience-card"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="card-header">
                    <div>
                      <h3>Cadena Comercial OXXO SA de CV</h3>
                      <p className="role">Ayudante de Tienda/Cajero/Encargado de turno nocturno</p>
                    </div>
                    <span className="date">2024</span>
                  </div>
                  <ul className="achievements">
                    <li><FaCheck className="check-icon" /> Experiencia en atención al cliente y manejo operativo.</li>
                  </ul>
                </motion.article>

                <motion.article 
                  className="experience-card"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  <div className="card-header">
                    <div>
                      <h3>Cinemex</h3>
                      <p className="role">Staff Multifuncional</p>
                    </div>
                    <span className="date">2023</span>
                  </div>
                  <ul className="achievements">
                    <li><FaCheck className="check-icon" /> Experiencia en atención al cliente y manejo operativo.</li>
                  </ul>
                </motion.article>
              </div>
            </motion.div>
          </section>

          {/* Estudios */}
          <section id="estudios" className="section">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">
                <span className="title-icon"><FaGraduationCap /></span>
                Estudios
              </h2>

              <div className="cards-grid">
                <motion.div 
                  className="study-card"
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="card-image">
                    <img src="/images/unam_info_logo.png" alt="UNAM" />
                  </div>
                  <div className="card-content">
                    <h4>Estudiante de Licenciatura en Informática</h4>
                    <p>Facultad de Estudios Superiores Cuautitlán, Universidad Nacional Autónoma de México.</p>
                    <span className="date-badge">2023 - Actualidad</span>
                  </div>
                </motion.div>

                <motion.div 
                  className="study-card"
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="card-image">
                    <img src="/images/prepa4_logo.png" alt="Prepa 4" />
                  </div>
                  <div className="card-content">
                    <h4>Técnico Especializado en Computación</h4>
                    <p>Escuela Nacional Preparatoria N° 4 "Vidal Castañeda y Nájera" UNAM.</p>
                    <span className="date-badge">2021-2022</span>
                  </div>
                </motion.div>
              </div>

              {/* Certificaciones */}
              <h3 className="subsection-title">Cursos y Certificaciones</h3>
              <div className="certifications-grid">
                <motion.div 
                  className="certification-card"
                  whileHover={{ y: -5 }}
                >
                  <img src="/images/spring.png" alt="Spring" />
                  <h4>Desarrollo Web en Java con Spring</h4>
                  <p>FES Cuautitlán, UNAM</p>
                </motion.div>
                <motion.div 
                  className="certification-card"
                  whileHover={{ y: -5 }}
                >
                  <img src="/images/node.png" alt="Node.js" />
                  <h4>Node.js y Angular</h4>
                  <p>FES Cuautitlán, UNAM</p>
                </motion.div>
                <motion.div 
                  className="certification-card"
                  whileHover={{ y: -5 }}
                >
                  <img src="/images/jupiter_anaconda.png" alt="IA" />
                  <h4>Inteligencia Artificial de Detección de Datos</h4>
                  <p>FES Cuautitlán, UNAM</p>
                </motion.div>
                <motion.div 
                  className="certification-card"
                  whileHover={{ y: -5 }}
                >
                  <img src="/images/images.jpeg" alt="Celulares" />
                  <h4>Reparación de Celulares y Tablets</h4>
                  <p>ANTAC</p>
                </motion.div>
                <motion.div 
                  className="certification-card"
                  whileHover={{ y: -5 }}
                >
                  <img src="/images/arduino.jpg" alt="Arduino" />
                  <h4>Taller de Robótica y Tecnología</h4>
                  <p>Colegio Salesiano Santa Julia</p>
                </motion.div>
              </div>

              {/* Idiomas */}
              <h3 className="subsection-title">Idiomas</h3>
              <div className="languages">
                <div className="language-tag">
                  <span className="lang-name">Español</span>
                  <span className="lang-level">Nativo</span>
                </div>
                <div className="language-tag">
                  <span className="lang-name">Inglés</span>
                  <span className="lang-level">Intermedio alto</span>
                  <span className="lang-desc">(lectura técnica, documentación y comunicación profesional)</span>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Tecnologías */}
          <section id="tecnologias" className="section">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">
                <span className="title-icon"><FaTools /></span>
                Tecnologías
              </h2>

              <div className="tech-section">
                <h3><FaCode /> Lenguajes Principales</h3>
                <div className="tech-grid">
                  <TechItem icon={<FaJava />} name="Java" />
                  <TechItem icon={<FaPython />} name="Python" />
                  <TechItem icon={<FaPhp />} name="PHP" />
                  <TechItem icon={<FaDatabase />} name="SQL" />
                  <TechItem icon={<FaCode />} name="C" />
                  <TechItem icon={<FaCode />} name="C++" />
                </div>
              </div>

              <div className="tech-section">
                <h3><FaCode /> Lenguajes Complementarios</h3>
                <div className="tech-grid">
                  <TechItem icon={<FaJs />} name="JavaScript/TypeScript" />
                  <TechItem icon={<FaCode />} name="C#" />
                  <TechItem icon={<FaTerminal />} name="Rust" />
                  <TechItem icon={<FaTerminal />} name="Bash" />
                </div>
                <p className="tech-note">(Exploración académica: Kotlin, Prolog, Fortran, Visual Basic, Elisp)</p>
              </div>

              <div className="tech-section">
                <h3><FaServer /> Backend</h3>
                <div className="tech-tags">
                  <span>Spring Boot</span>
                  <span>Laravel</span>
                  <span>Flask</span>
                  <span>Django</span>
                  <span>Node.js</span>
                </div>
                <ul className="tech-list">
                  <li>Diseño de APIs REST</li>
                  <li>Autenticación con JWT y control de roles</li>
                  <li>Arquitectura MVC</li>
                  <li>Modelado de bases de datos relacionales</li>
                  <li>Manejo de archivos (BLOBs)</li>
                  <li>Desarrollo de herramientas CLI</li>
                </ul>
              </div>

              <div className="tech-section">
                <h3><FaAngular /> Frontend</h3>
                <div className="tech-tags">
                  <span>Angular</span>
                  <span>Bootstrap</span>
                  <span>Three.js</span>
                </div>
                <ul className="tech-list">
                  <li>Integración cliente-servidor</li>
                  <li>SPA con Angular</li>
                  <li>Interfaces interactivas</li>
                </ul>
              </div>

              <div className="tech-section">
                <h3><FaDatabase /> Bases de Datos</h3>
                <div className="tech-tags">
                  <span>MySQL</span>
                  <span>MariaDB</span>
                  <span>SQLite</span>
                  <span>MongoDB</span>
                </div>
                <ul className="tech-list">
                  <li>Normalización</li>
                  <li>Relaciones complejas</li>
                  <li>Experiencia con ORMs en Java (JPA), PHP (Eloquent) y Python.</li>
                </ul>
              </div>

              <div className="tech-section">
                <h3><FaLinux /> Sistemas, Infraestructura y DevOps</h3>
                <div className="tech-tags">
                  <span>Linux (Debian, Arch, Ubuntu)</span>
                </div>
                <ul className="tech-list">
                  <li>Administración de entornos Linux personales</li>
                  <li>Configuración de servidores web con Nginx</li>
                  <li>Despliegue manual de aplicaciones backend</li>
                  <li>Acceso remoto mediante SSH</li>
                  <li>Redes privadas con Tailscale</li>
                  <li>Control de versiones con Git</li>
                </ul>
              </div>

              <div className="tech-section">
                <h3><FaStar /> Desarrollo Creativo y Experimental</h3>
                <ul className="tech-list">
                  <li>Desarrollo 2D con Godot</li>
                  <li>Desarrollo de modificaciones para DOOM</li>
                  <li>Implementación de bots automatizados</li>
                  <li>Servidor web y proxy autogestionado (antiX Linux)</li>
                  <li>Proyecto CLI de gestión de bases de datos (PySQL)</li>
                  <li>Orbitar.io</li>
                  <li>Edición audiovisual (DaVinci Resolve, After Effects, Photoshop)</li>
                </ul>
              </div>
            </motion.div>
          </section>

          {/* Logros */}
          <section id="logros" className="section">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">
                <span className="title-icon"><FaStar /></span>
                Logros Académicos
              </h2>

              <div className="achievements-grid">
                <motion.div 
                  className="achievement-card"
                  whileHover={{ scale: 1.02 }}
                >
                  <img src="/images/icpc.webp" alt="ICPC" />
                  <div className="achievement-content">
                    <h4>Mención Honorable ICPC Gran Premio de México</h4>
                    <p>Equipo FES Cuautitlán - UNAM</p>
                    <span>Abril a Octubre 2025</span>
                  </div>
                </motion.div>

                <motion.div 
                  className="achievement-card"
                  whileHover={{ scale: 1.02 }}
                >
                  <img src="/images/stampledLemon.png" alt="Stapled Lemon" />
                  <div className="achievement-content">
                    <h4>Stapled Lemon Homework Manager</h4>
                    <p>Tercer Encuentro de Creatividad e Innovación de Proyectos Informáticos</p>
                    <span>19 de mayo de 2025</span>
                  </div>
                </motion.div>
              </div>

              {/* Destrezas */}
              <h3 className="subsection-title">Destrezas</h3>
              <div className="skills-grid">
                <div className="skill-item">
                  <h4>Liderazgo técnico</h4>
                  <p>Organización de tareas, definición de arquitectura y seguimiento de avances.</p>
                </div>
                <div className="skill-item">
                  <h4>Documentación técnica</h4>
                  <p>Diagramas, README técnicos, modelado de bases de datos y justificación de decisiones.</p>
                </div>
                <div className="skill-item">
                  <h4>Aprendizaje autónomo</h4>
                  <p>Adaptación rápida a tecnologías emergentes y trabajo con sistemas legacy.</p>
                </div>
                <div className="skill-item">
                  <h4>Pensamiento estructurado</h4>
                  <p>Análisis lógico de requerimientos y diseño de soluciones escalables.</p>
                </div>
                <div className="skill-item">
                  <h4>Comunicación técnica</h4>
                  <p>Colaboración en equipos pequeños y exposición clara de conceptos.</p>
                </div>
              </div>

              {/* Intereses */}
              <h3 className="subsection-title">Intereses</h3>
              <div className="interests-section">
                <div className="interest-card">
                  <h4><FaHeart /> Intereses Personales</h4>
                  <ul>
                    <li>Medios audiovisuales (cine, series, videojuegos) con enfoque analítico</li>
                    <li>Proyectos personales de programación y creación digital</li>
                    <li>Lectura técnica y exploración de herramientas</li>
                    <li>Música (guitarra) como actividad creativa</li>
                  </ul>
                </div>
                <div className="interest-card">
                  <h4><FaStar /> Intereses Profesionales</h4>
                  <p>Tecnologías emergentes, diseño de sistemas, desarrollo de videojuegos, narrativa audiovisual y producción creativa digital.</p>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Contacto */}
          <section id="contacto" className="section">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">
                <span className="title-icon"><FaPaperPlane /></span>
                Contáctame
              </h2>

              <div className="contact-card">
                <p>¿Te gustaría contactarme? ¡Escríbeme!</p>
                <form className="contact-form" onSubmit={handleSubmit} ref={formRef}>
                  <div className="form-row">
                    <input type="text" name="name" placeholder="Nombre" value={formData.name} onChange={handleInputChange} required />
                    <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleInputChange} required />
                  </div>
                  <input type="text" name="subject" placeholder="Asunto" value={formData.subject} onChange={handleInputChange} />
                  <textarea name="message" placeholder="Mensaje" rows="6" value={formData.message} onChange={handleInputChange} required></textarea>
                  <button type="submit" className="submit-btn" disabled={formStatus === "sending"}>
                    {formStatus === "sending" ? "Enviando..." : formStatus === "success" ? "Enviado!" : formStatus === "error" ? "Intentar de nuevo" : <><FaPaperPlane /> Enviar Mensaje</>}
                  </button>
                  {formStatus === "success" && <p className="form-message success">¡Mensaje enviado correctamente!</p>}
                  {formStatus === "error" && <p className="form-message error">Por favor completa todos los campos requeridos.</p>}
                </form>
              </div>
            </motion.div>
          </section>

          {/* Footer */}
          <footer className="footer">
            <p>© 2026 Daniel H. Peraza Yañez</p>
          </footer>
        </main>
      </div>
    </ThemeContext.Provider>
  )
}

// Theme Toggle Component
function ThemeToggle() {
  const context = useContext(ThemeContext)
  const darkMode = context?.darkMode ?? false
  const toggleDarkMode = context?.toggleDarkMode ?? (() => {})
  
  return (
    <motion.button 
      className="theme-toggle"
      onClick={toggleDarkMode}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
    >
      <AnimatePresence mode="wait">
        {darkMode ? (
          <motion.div
            key="sun"
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
          >
            <FaSun />
          </motion.div>
        ) : (
          <motion.div
            key="moon"
            initial={{ rotate: 90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: -90, opacity: 0 }}
          >
            <FaMoon />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  )
}

// Tech Item Component
function TechItem({ icon, name }) {
  return (
    <motion.div 
      className="tech-item"
      whileHover={{ scale: 1.1, y: -5 }}
      transition={{ type: "spring", stiffness: 400 }}
    >
      <span className="tech-icon">{icon}</span>
      <span className="tech-name">{name}</span>
    </motion.div>
  )
}

export default App
