/**
 * ImpulsaPro - Lógica de Portal Inteligente de Empleabilidad
 * Arquitectura Vanilla JS limpia, modular y sin dependencias externas.
 */

// ============================================================================
// 1. BASE DE DATOS SIMULADA (3 SEGMENTOS CON OFERTAS REALISTAS)
// ============================================================================
const JOBS_DATA = [
  // --- SEGMENTO 1: ESTUDIANTES UNIVERSITARIOS ---
  {
    id: 'EST-01',
    segment: 'estudiantes',
    title: 'Practicante Preprofesional de Desarrollo Web',
    company: 'TechAndes Soluciones',
    salary: 'S/ 1,250 / mes (Subvención)',
    schedule: 'Mañana',
    scheduleDetail: 'Lunes a Viernes • 8:00 AM - 2:00 PM',
    category: 'Ingeniería de Sistemas',
    experience: 'Sin experiencia',
    location: 'Remoto',
    description: 'Apoyo en maquetación HTML/CSS, consumo de APIs REST y pruebas funcionales con mentoría directa de un Tech Lead.'
  },
  {
    id: 'EST-02',
    segment: 'estudiantes',
    title: 'Practicante de Marketing Digital y Contenidos',
    company: 'Impulso Retail Perú',
    salary: 'S/ 1,150 / mes (Subvención)',
    schedule: 'Tarde',
    scheduleDetail: 'Lunes a Viernes • 2:00 PM - 8:00 PM',
    category: 'Marketing',
    experience: 'Sin experiencia',
    location: 'Híbrido - Miraflores',
    description: 'Gestión de grillas de contenido, métricas básicas en redes sociales y apoyo en campañas estacionales.'
  },
  {
    id: 'EST-03',
    segment: 'estudiantes',
    title: 'Practicante de Operaciones y Procesos',
    company: 'Logística Pacífico S.A.',
    salary: 'S/ 1,300 / mes + Seguro FOLA',
    schedule: 'Flexible',
    scheduleDetail: '30 horas semanales adaptables a horario de clases',
    category: 'Ingeniería Industrial',
    experience: 'Sin experiencia',
    location: 'Híbrido - San Isidro',
    description: 'Documentación de flujos operativos, tableros de indicadores en Excel y seguimiento de KPIs.'
  },
  {
    id: 'EST-04',
    segment: 'estudiantes',
    title: 'Practicante Contable y Tributario',
    company: 'Estudio Contable Vértice',
    salary: 'S/ 1,150 / mes',
    schedule: 'Mañana',
    scheduleDetail: 'Lunes a Viernes • 8:30 AM - 2:30 PM',
    category: 'Contabilidad',
    experience: 'Sin experiencia',
    location: 'Presencial - Cercado',
    description: 'Registro de comprobantes electrónicos, conciliaciones bancarias básicas y apoyo en declaraciones mensuales.'
  },

  // --- SEGMENTO 2: EGRESADOS (RECIÉN GRADUADOS) ---
  {
    id: 'EGR-01',
    segment: 'egresados',
    title: 'Analista Junior de Datos & BI (Programa Trainee)',
    company: 'Financiera Crecer',
    salary: 'S/ 2,800 / mes + Planilla completa',
    schedule: 'Full-time',
    scheduleDetail: 'Lunes a Viernes • 9:00 AM - 6:00 PM',
    category: 'Ingeniería de Sistemas',
    experience: '0 - 1 año',
    location: 'Híbrido - San Isidro',
    description: 'Programa de entrenamiento intensivo de 6 meses en SQL, Power BI y modelado de indicadores comerciales.'
  },
  {
    id: 'EGR-02',
    segment: 'egresados',
    title: 'Asistente Comercial y Gestión de Cuentas',
    company: 'Corporación Nova',
    salary: 'S/ 2,500 / mes + Bonos',
    schedule: 'Full-time',
    scheduleDetail: 'Lunes a Viernes • 8:30 AM - 5:30 PM',
    category: 'Administración',
    experience: '0 - 1 año',
    location: 'Presencial - Surco',
    description: 'Seguimiento a cartera B2B, elaboración de propuestas comerciales y coordinación con áreas internas.'
  },
  {
    id: 'EGR-03',
    segment: 'egresados',
    title: 'Diseñador UX/UI Junior',
    company: 'Estudio Digital Khipu',
    salary: 'S/ 2,700 / mes',
    schedule: 'Full-time',
    scheduleDetail: 'Lunes a Viernes • 9:00 AM - 6:00 PM',
    category: 'Marketing',
    experience: '0 - 1 año',
    location: 'Remoto',
    description: 'Prototipado en Figma, pruebas de usabilidad con usuarios y mantenimiento de Design Systems.'
  },
  {
    id: 'EGR-04',
    segment: 'egresados',
    title: 'Ingeniero Junior de Mejora Continua',
    company: 'Manufactura Andina',
    salary: 'S/ 2,900 / mes',
    schedule: 'Full-time',
    scheduleDetail: 'Lunes a Viernes • 8:00 AM - 5:00 PM',
    category: 'Ingeniería Industrial',
    experience: '0 - 1 año',
    location: 'Presencial - Cercado',
    description: 'Análisis de tiempos y movimientos, implementación de metodología 5S y reducción de mermas.'
  },

  // --- SEGMENTO 3: PROFESIONALES (CON EXPERIENCIA) ---
  {
    id: 'PRO-01',
    segment: 'profesionales',
    title: 'Arquitecto Frontend Senior (React / TypeScript)',
    company: 'Banca Digital Perú',
    salary: 'S/ 9,500 - S/ 11,500 / mes',
    schedule: 'Flexible',
    scheduleDetail: 'Full-time flexible por objetivos',
    category: 'Ingeniería de Sistemas',
    experience: '5+ años',
    location: 'Remoto',
    description: 'Liderazgo técnico de microfrontends, estándares de accesibilidad WCAG y mentoría a squads.'
  },
  {
    id: 'PRO-02',
    segment: 'profesionales',
    title: 'Jefe de Planeamiento Financiero (FP&A)',
    company: 'Grupo Empresarial Horizonte',
    salary: 'S/ 8,800 / mes + Bono anual',
    schedule: 'Full-time',
    scheduleDetail: 'Lunes a Viernes • 9:00 AM - 6:00 PM',
    category: 'Contabilidad',
    experience: '5+ años',
    location: 'Híbrido - San Isidro',
    description: 'Control presupuestal corporativo, evaluación de proyectos de inversión y reportes a directorio.'
  },
  {
    id: 'PRO-03',
    segment: 'profesionales',
    title: 'Especialista Senior en Growth Marketing',
    company: 'SaludConecta Latam',
    salary: 'S/ 6,500 / mes',
    schedule: 'Full-time',
    scheduleDetail: 'Lunes a Viernes • 9:00 AM - 6:00 PM',
    category: 'Marketing',
    experience: '3+ años',
    location: 'Híbrido - Miraflores',
    description: 'Estrategia de adquisición multicanal, optimización de embudos de conversión (CRO) y analítica avanzada.'
  },
  {
    id: 'PRO-04',
    segment: 'profesionales',
    title: 'Subgerente de Cadena de Suministro',
    company: 'Distribuidora Nacional',
    salary: 'S/ 8,200 / mes',
    schedule: 'Full-time',
    scheduleDetail: 'Lunes a Viernes • 8:30 AM - 6:00 PM',
    category: 'Ingeniería Industrial',
    experience: '5+ años',
    location: 'Presencial - Surco',
    description: 'Gestión integral de compras, inventarios y negociación con operadores logísticos nacionales.'
  }
];

// ============================================================================
// 2. CONFIGURACIÓN DE MÓDULOS HUMAN-AI POR SEGMENTO
// ============================================================================
const AI_MODULES_CONFIG = {
  estudiantes: {
    title: 'Recomendador de Horarios Compatibles',
    criteriaLabel: 'Selecciona tu turno de clases universitarias:',
    options: [
      { value: 'Tarde/Noche', label: 'Estudio en turno Tarde / Noche (Libre en mañanas)', recommendedId: 'EST-01', scheduleFilter: 'Mañana' },
      { value: 'Mañana', label: 'Estudio en turno Mañana (Libre en tardes)', recommendedId: 'EST-02', scheduleFilter: 'Tarde' },
      { value: 'Variable', label: 'Horario universitario variable por ciclos', recommendedId: 'EST-03', scheduleFilter: 'Flexible' }
    ],
    selectedOptionIndex: 0,
    buildJustification(opt) {
      return `Detectamos disponibilidad compatible con "${opt.label}". Priorizamos vacantes de 30 horas semanales sin cruce con tus bloques académicos y con convenio de prácticas preprofesionales.`;
    }
  },
  egresados: {
    title: 'Analizador de Brecha Junior',
    criteriaLabel: 'Selecciona tu fortaleza principal sin experiencia previa:',
    options: [
      { value: 'Proyectos', label: 'Proyectos universitarios y portafolio práctico', recommendedId: 'EGR-01', careerFilter: '' },
      { value: 'Liderazgo', label: 'Voluntariado, liderazgo estudiantil o idiomas', recommendedId: 'EGR-02', careerFilter: 'Administración' },
      { value: 'Cursos', label: 'Certificaciones técnicas y cursos especializados', recommendedId: 'EGR-03', careerFilter: 'Marketing' }
    ],
    selectedOptionIndex: 0,
    buildJustification(opt) {
      return `Aunque no cuentes con experiencia laboral formal, tu perfil encaja en un 89% gracias a "${opt.label}". Seleccionamos programas Trainee que valoran competencias transferibles sobre años previos.`;
    }
  },
  profesionales: {
    title: 'Estimador de Banda Salarial y Rol',
    criteriaLabel: 'Selecciona tu rango de experiencia comprobada:',
    options: [
      { value: '5+ años', label: '5 a 8 años (Perfil Senior / Arquitectura / Jefatura)', recommendedId: 'PRO-01', expFilter: '5+ años' },
      { value: '3+ años', label: '3 a 5 años (Especialista Senior)', recommendedId: 'PRO-03', expFilter: '3+ años' }
    ],
    selectedOptionIndex: 0,
    buildJustification(opt) {
      return `Para "${opt.label}", el percentil 75 del mercado en Lima se ubica entre S/ 6,500 y S/ 11,500. Filtramos roles con autonomía estratégica y esquemas híbridos o remotos.`;
    }
  }
};

// ============================================================================
// 3. ESTADO GLOBAL DE LA APLICACIÓN
// ============================================================================
const state = {
  user: null,                 // { name, email, dni, phone, segment, isGuest }
  currentSegment: 'estudiantes',
  selectedJob: null,
  highlightedJobId: null,
  fontScale: 100,             // Porcentaje de tamaño de fuente (85% a 125%)
  dimMode: false
};

// ============================================================================
// 4. UTILIDADES DE INTERFAZ (TOASTS Y NAVEGACIÓN DE PANTALLAS)
// ============================================================================
function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3800);
}

function showScreen(screenId) {
  const screens = ['screen-auth', 'screen-dashboard', 'screen-application'];
  screens.forEach(id => {
    document.getElementById(id).classList.toggle('hidden', id !== screenId);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================================================
// 5. ACCESIBILIDAD GLOBAL (A-, A+, LUZ TENUE)
// ============================================================================
function initAccessibilityControls() {
  const btnDec = document.getElementById('btn-font-dec');
  const btnInc = document.getElementById('btn-font-inc');
  const btnDim = document.getElementById('btn-dim-mode');

  btnDec.addEventListener('click', () => {
    if (state.fontScale > 85) {
      state.fontScale -= 5;
      document.documentElement.style.fontSize = `${(16 * state.fontScale) / 100}px`;
      showToast(`Tamaño de texto reducido (${state.fontScale}%)`);
    }
  });

  btnInc.addEventListener('click', () => {
    if (state.fontScale < 125) {
      state.fontScale += 5;
      document.documentElement.style.fontSize = `${(16 * state.fontScale) / 100}px`;
      showToast(`Tamaño de texto aumentado (${state.fontScale}%)`);
    }
  });

  btnDim.addEventListener('click', () => {
    state.dimMode = !state.dimMode;
    document.documentElement.setAttribute('data-theme', state.dimMode ? 'dim' : 'normal');
    btnDim.setAttribute('aria-pressed', String(state.dimMode));
    showToast(state.dimMode ? 'Modo Luz Tenue activado (brillo reducido)' : 'Modo Estándar restaurado');
  });
}

// ============================================================================
// 6. PANTALLA 1: AUTENTICACIÓN, VALIDACIÓN AMABLE E INVITADO
// ============================================================================
function initAuthGateway() {
  const tabLogin = document.getElementById('tab-login');
  const tabRegister = document.getElementById('tab-register');
  const panelLogin = document.getElementById('panel-login');
  const panelRegister = document.getElementById('panel-register');

  // Alternar pestañas Iniciar Sesión / Registrarse
  tabLogin.addEventListener('click', () => {
    tabLogin.classList.add('active');
    tabRegister.classList.remove('active');
    tabLogin.setAttribute('aria-selected', 'true');
    tabRegister.setAttribute('aria-selected', 'false');
    panelLogin.classList.remove('hidden');
    panelRegister.classList.add('hidden');
  });

  tabRegister.addEventListener('click', () => {
    tabRegister.classList.add('active');
    tabLogin.classList.remove('active');
    tabRegister.setAttribute('aria-selected', 'true');
    tabLogin.setAttribute('aria-selected', 'false');
    panelRegister.classList.remove('hidden');
    panelLogin.classList.add('hidden');
  });

  // Validar e Iniciar Sesión
  panelLogin.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const pass = document.getElementById('login-pass').value.trim();
    let valid = true;

    document.getElementById('err-login-email').textContent = '';
    document.getElementById('err-login-pass').textContent = '';

    if (!email.includes('@')) {
      document.getElementById('err-login-email').textContent = 'Ingresa un correo electrónico válido.';
      valid = false;
    }
    if (pass.length < 4) {
      document.getElementById('err-login-pass').textContent = 'Ingresa tu contraseña (mínimo 4 caracteres).';
      valid = false;
    }
    if (!valid) return;

    const inferredName = email.split('@')[0].replace('.', ' ');
    enterDashboard({
      name: inferredName.charAt(0).toUpperCase() + inferredName.slice(1),
      email,
      dni: '72489103',
      phone: '987654321',
      segment: 'egresados',
      isGuest: false
    });
    showToast('¡Bienvenido de nuevo a ImpulsaPro!');
  });

  // Validar Registro (DNI 8 dígitos, celular, correo)
  panelRegister.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const dni = document.getElementById('reg-dni').value.trim();
    const phone = document.getElementById('reg-phone').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const segment = document.getElementById('reg-segment').value;

    // Limpiar mensajes previos
    ['err-reg-name', 'err-reg-dni', 'err-reg-phone', 'err-reg-email'].forEach(id => {
      document.getElementById(id).textContent = '';
    });

    let isValid = true;

    if (name.length < 3) {
      document.getElementById('err-reg-name').textContent = 'Por favor, ingresa tu nombre y apellido.';
      isValid = false;
    }
    if (!/^\d{8}$/.test(dni)) {
      document.getElementById('err-reg-dni').textContent = 'El DNI debe tener exactamente 8 dígitos numéricos.';
      isValid = false;
    }
    if (!/^\d{9}$/.test(phone)) {
      document.getElementById('err-reg-phone').textContent = 'Ingresa un celular válido de 9 dígitos.';
      isValid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById('err-reg-email').textContent = 'El formato del correo electrónico no es válido.';
      isValid = false;
    }

    if (!isValid) {
      showToast('Revisa los campos marcados antes de continuar.');
      return;
    }

    enterDashboard({ name, email, dni, phone, segment, isGuest: false });
    showToast(`Cuenta creada con éxito. Bienvenido/a, ${name}.`);
  });

  // Entrar como Invitado
  document.getElementById('btn-guest').addEventListener('click', () => {
    enterDashboard({
      name: 'Invitado Explorador',
      email: '',
      dni: '',
      phone: '',
      segment: 'estudiantes',
      isGuest: true
    });
    showToast('Has ingresado en Modo Exploración.');
  });

  // Botón Salir / Cerrar Sesión
  document.getElementById('btn-logout').addEventListener('click', () => {
    state.user = null;
    document.getElementById('user-session-badge').classList.add('hidden');
    showScreen('screen-auth');
    showToast('Sesión cerrada.');
  });

  // Botón en banner de invitado para ir a registro
  document.getElementById('btn-guest-register').addEventListener('click', () => {
    showScreen('screen-auth');
    tabRegister.click();
  });
}

function enterDashboard(userObj) {
  state.user = userObj;
  state.currentSegment = userObj.segment;

  // Actualizar cabecera
  const sessionBadge = document.getElementById('user-session-badge');
  document.getElementById('user-display-name').textContent = userObj.isGuest ? 'Modo Invitado' : `Hola, ${userObj.name}`;
  sessionBadge.classList.remove('hidden');

  // Mostrar u ocultar banner de invitado
  document.getElementById('guest-banner').classList.toggle('hidden', !userObj.isGuest);

  switchSegment(state.currentSegment);
  showScreen('screen-dashboard');
}

// ============================================================================
// 7. PANTALLA 2: SEGMENTOS, MÓDULO HUMAN-AI, FILTROS Y TARJETAS DE EMPLEO
// ============================================================================
function initDashboard() {
  // Selector de Segmentos
  document.querySelectorAll('.segment-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const seg = tab.getAttribute('data-segment');
      switchSegment(seg);
    });
  });

  // Filtros
  document.getElementById('filter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    renderJobs();
    showToast('Filtros aplicados.');
  });

  document.getElementById('btn-clear-filters').addEventListener('click', () => {
    document.getElementById('filter-form').reset();
    state.highlightedJobId = null;
    renderJobs();
    showToast('Filtros restablecidos.');
  });

  // Controles Human-AI Interaction
  initAiModuleControls();
}

function switchSegment(segment) {
  state.currentSegment = segment;
  state.highlightedJobId = null;

  // Actualizar pestañas activas
  document.querySelectorAll('.segment-tab').forEach(tab => {
    tab.classList.toggle('active', tab.getAttribute('data-segment') === segment);
  });

  // Resetear filtros al cambiar de segmento para evitar listas vacías confusas
  document.getElementById('filter-form').reset();

  // Renderizar módulo IA correspondiente y ofertas
  renderAiModule();
  renderJobs();
}

function renderAiModule() {
  const container = document.getElementById('ai-module-container');
  container.classList.remove('hidden');
  document.getElementById('ai-criteria-editor').classList.add('hidden');

  const config = AI_MODULES_CONFIG[state.currentSegment];
  const currentOpt = config.options[config.selectedOptionIndex];

  document.getElementById('ai-module-title').textContent = config.title;
  document.getElementById('ai-module-justification').textContent = config.buildJustification(currentOpt);

  // Poblar selector de criterios
  const select = document.getElementById('ai-criteria-input');
  document.getElementById('ai-criteria-label').textContent = config.criteriaLabel;
  select.innerHTML = config.options.map((opt, idx) =>
    `<option value="${idx}" ${idx === config.selectedOptionIndex ? 'selected' : ''}>${opt.label}</option>`
  ).join('');
}

function initAiModuleControls() {
  // 1. Aceptar sugerencia -> Filtra/Resalta la oferta recomendada
  document.getElementById('btn-ai-accept').addEventListener('click', () => {
    const config = AI_MODULES_CONFIG[state.currentSegment];
    const currentOpt = config.options[config.selectedOptionIndex];

    if (currentOpt.scheduleFilter) {
      document.getElementById('filter-schedule').value = currentOpt.scheduleFilter;
    }
    if (currentOpt.careerFilter) {
      document.getElementById('filter-career').value = currentOpt.careerFilter;
    }
    if (currentOpt.expFilter) {
      document.getElementById('filter-experience').value = currentOpt.expFilter;
    }

    state.highlightedJobId = currentOpt.recommendedId;
    renderJobs();
    showToast('Sugerencia IA aplicada: oferta destacada en naranja.');
  });

  // 2. Modificar criterios -> Abre editor inline
  document.getElementById('btn-ai-modify').addEventListener('click', () => {
    document.getElementById('ai-criteria-editor').classList.toggle('hidden');
  });

  document.getElementById('btn-ai-apply-criteria').addEventListener('click', () => {
    const config = AI_MODULES_CONFIG[state.currentSegment];
    const newIdx = parseInt(document.getElementById('ai-criteria-input').value, 10);
    config.selectedOptionIndex = newIdx;
    renderAiModule();
    showToast('Criterios de IA actualizados.');
  });

  // 3. Rechazar / Ocultar -> Control total del usuario
  document.getElementById('btn-ai-reject').addEventListener('click', () => {
    document.getElementById('ai-module-container').classList.add('hidden');
    state.highlightedJobId = null;
    renderJobs();
    showToast('Sugerencia IA ocultada.');
  });
}

function renderJobs() {
  const career = document.getElementById('filter-career').value;
  const experience = document.getElementById('filter-experience').value;
  const schedule = document.getElementById('filter-schedule').value;
  const location = document.getElementById('filter-location').value;

  const filtered = JOBS_DATA.filter(job => {
    if (job.segment !== state.currentSegment) return false;
    if (career && job.category !== career) return false;
    if (experience && job.experience !== experience) return false;
    if (schedule && job.schedule !== schedule) return false;
    if (location && job.location !== location) return false;
    return true;
  });

  const segmentLabels = {
    estudiantes: 'Prácticas para Estudiantes Universitarios',
    egresados: 'Oportunidades Junior y Trainee para Egresados',
    profesionales: 'Posiciones Especializadas para Profesionales'
  };

  document.getElementById('jobs-list-heading').textContent = segmentLabels[state.currentSegment];
  document.getElementById('jobs-count-text').textContent = `Mostrando ${filtered.length} ${filtered.length === 1 ? 'oportunidad disponible' : 'oportunidades disponibles'}`;

  const listEl = document.getElementById('jobs-list');

  if (filtered.length === 0) {
    listEl.innerHTML = `
      <div class="job-card" style="grid-column: 1 / -1; text-align: center; padding: 2rem;">
        <h3 class="job-title">No encontramos ofertas con esa combinación exacta</h3>
        <p class="job-company">Prueba limpiando alguno de los filtros laterales para ampliar tus opciones.</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = filtered.map(job => {
    const isHighlighted = job.id === state.highlightedJobId;
    return `
      <article class="job-card ${isHighlighted ? 'highlighted-ai' : ''}">
        <div>
          <div class="job-card-top">
            <span class="job-category-pill">${job.category}</span>
            <span class="job-salary">${job.salary}</span>
          </div>
          <h3 class="job-title">${job.title}</h3>
          <p class="job-company">${job.company}</p>

          <ul class="job-meta-list">
            <li><strong>Horario:</strong> ${job.scheduleDetail}</li>
            <li><strong>Ubicación:</strong> ${job.location}</li>
            <li><strong>Experiencia:</strong> ${job.experience}</li>
          </ul>

          <!-- Revelación progresiva: detalles extra colapsables -->
          <div id="details-${job.id}" class="job-extra-details hidden">
            ${job.description}
          </div>
        </div>

        <div class="job-card-actions">
          <button type="button" class="btn-outline btn-sm" onclick="toggleJobDetails('${job.id}', this)">
            Ver detalle
          </button>
          <button type="button" class="btn-primary btn-sm" style="flex:1;" onclick="openApplication('${job.id}')">
            Postular
          </button>
        </div>
      </article>
    `;
  }).join('');
}

// Revelación progresiva en tarjeta
window.toggleJobDetails = function(jobId, btn) {
  const box = document.getElementById(`details-${jobId}`);
  const isHidden = box.classList.toggle('hidden');
  btn.textContent = isHidden ? 'Ver detalle' : 'Ocultar detalle';
};

// ============================================================================
// 8. PANTALLA 3: RESUMEN Y CONFIRMACIÓN DE POSTULACIÓN
// ============================================================================
window.openApplication = function(jobId) {
  const job = JOBS_DATA.find(j => j.id === jobId);
  if (!job) return;
  state.selectedJob = job;

  // Resetear estado visual de comprobante
  document.getElementById('application-receipt').classList.add('hidden');
  document.getElementById('application-action-bar').classList.remove('hidden');

  // Renderizar resumen del puesto
  document.getElementById('job-summary-details').innerHTML = `
    <div class="summary-item"><dt>Puesto</dt><dd>${job.title}</dd></div>
    <div class="summary-item"><dt>Empresa</dt><dd>${job.company}</dd></div>
    <div class="summary-item"><dt>Remuneración</dt><dd>${job.salary}</dd></div>
    <div class="summary-item"><dt>Horario</dt><dd>${job.scheduleDetail}</dd></div>
    <div class="summary-item"><dt>Categoría</dt><dd>${job.category}</dd></div>
    <div class="summary-item"><dt>Lugar / Modalidad</dt><dd>${job.location}</dd></div>
  `;

  // Renderizar datos del postulante o formulario rápido si es invitado
  const regView = document.getElementById('applicant-registered-view');
  const guestForm = document.getElementById('guest-quick-form');

  if (state.user && !state.user.isGuest) {
    regView.classList.remove('hidden');
    guestForm.classList.add('hidden');
    document.getElementById('applicant-summary-details').innerHTML = `
      <div class="summary-item"><dt>Postulante</dt><dd>${state.user.name}</dd></div>
      <div class="summary-item"><dt>DNI</dt><dd>${state.user.dni}</dd></div>
      <div class="summary-item"><dt>Correo electrónico</dt><dd>${state.user.email}</dd></div>
      <div class="summary-item"><dt>Celular</dt><dd>${state.user.phone}</dd></div>
    `;
  } else {
    regView.classList.add('hidden');
    guestForm.classList.remove('hidden');
  }

  showScreen('screen-application');
};

function initApplicationScreen() {
  // Volver / Cancelar (Control y libertad del usuario)
  document.getElementById('btn-cancel-application').addEventListener('click', () => {
    showScreen('screen-dashboard');
    showToast('Postulación cancelada. Regresaste al listado.');
  });

  document.getElementById('btn-back-after-success').addEventListener('click', () => {
    showScreen('screen-dashboard');
  });

  // Confirmar Postulación
  document.getElementById('btn-confirm-application').addEventListener('click', () => {
    // Si es invitado, validar el formulario rápido primero
    if (state.user && state.user.isGuest) {
      const qName = document.getElementById('quick-name').value.trim();
      const qDni = document.getElementById('quick-dni').value.trim();
      const qEmail = document.getElementById('quick-email').value.trim();
      const qPhone = document.getElementById('quick-phone').value.trim();

      ['err-quick-name', 'err-quick-dni', 'err-quick-email', 'err-quick-phone'].forEach(id => {
        document.getElementById(id).textContent = '';
      });

      let ok = true;
      if (qName.length < 3) {
        document.getElementById('err-quick-name').textContent = 'Ingresa tu nombre completo.';
        ok = false;
      }
      if (!/^\d{8}$/.test(qDni)) {
        document.getElementById('err-quick-dni').textContent = 'El DNI debe tener 8 dígitos.';
        ok = false;
      }
      if (!qEmail.includes('@')) {
        document.getElementById('err-quick-email').textContent = 'Correo inválido.';
        ok = false;
      }
      if (!/^\d{9}$/.test(qPhone)) {
        document.getElementById('err-quick-phone').textContent = 'Celular de 9 dígitos.';
        ok = false;
      }
      if (!ok) {
        showToast('Completa tus datos correctamente para confirmar.');
        return;
      }

      // Actualizar estado del usuario ya registrado
      state.user = {
        name: qName,
        dni: qDni,
        email: qEmail,
        phone: qPhone,
        segment: state.currentSegment,
        isGuest: false
      };
      document.getElementById('user-display-name').textContent = `Hola, ${qName}`;
      document.getElementById('guest-banner').classList.add('hidden');
    }

    const code = `POST-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    document.getElementById('receipt-code').textContent = code;
    document.getElementById('application-action-bar').classList.add('hidden');
    document.getElementById('application-receipt').classList.remove('hidden');
    showToast('¡Postulación enviada correctamente!');
  });

  // Descargar comprobante en texto plano
  document.getElementById('btn-download-receipt').addEventListener('click', () => {
    if (!state.selectedJob || !state.user) return;
    const code = document.getElementById('receipt-code').textContent;
    const content = [
      'COMPROBANTE DE POSTULACIÓN - IMPULSAPRO',
      '=======================================',
      `Código: ${code}`,
      `Fecha: ${new Date().toLocaleDateString('es-PE')}`,
      '',
      'DATOS DEL POSTULANTE:',
      `Nombre: ${state.user.name}`,
      `DNI: ${state.user.dni}`,
      `Correo: ${state.user.email}`,
      `Celular: ${state.user.phone}`,
      '',
      'PUESTO POSTULADO:',
      `Cargo: ${state.selectedJob.title}`,
      `Empresa: ${state.selectedJob.company}`,
      `Sueldo: ${state.selectedJob.salary}`,
      `Horario: ${state.selectedJob.scheduleDetail}`,
      `Ubicación: ${state.selectedJob.location}`
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${code}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Comprobante descargado.');
  });
}

// ============================================================================
// 9. ASISTENTE VIRTUAL FLOTANTE (CHATBOT BÁSICO)
// ============================================================================
function initChatbot() {
  const toggleBtn = document.getElementById('chatbot-toggle');
  const closeBtn = document.getElementById('chatbot-close');
  const chatWin = document.getElementById('chatbot-window');
  const chatForm = document.getElementById('chatbot-form');
  const chatInput = document.getElementById('chatbot-input');
  const messagesBox = document.getElementById('chatbot-messages');

  const toggleChat = (open) => {
    chatWin.classList.toggle('hidden', !open);
    toggleBtn.setAttribute('aria-expanded', String(open));
    if (open) chatInput.focus();
  };

  toggleBtn.addEventListener('click', () => {
    const isClosed = chatWin.classList.contains('hidden');
    toggleChat(isClosed);
  });

  closeBtn.addEventListener('click', () => toggleChat(false));

  function appendMessage(text, sender) {
    const msg = document.createElement('div');
    msg.className = `chat-msg ${sender}`;
    msg.textContent = text;
    messagesBox.appendChild(msg);
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  function getBotReply(query) {
    const q = query.toLowerCase();
    if (q.includes('dni') || q.includes('documento')) {
      return 'Para validar tu identidad ante las empresas en Perú, solicitamos tu DNI de 8 dígitos exactos. Si entraste como invitado, podrás ingresarlo justo antes de confirmar tu postulación.';
    }
    if (q.includes('postul')) {
      return 'Es muy sencillo: 1) Elige tu segmento arriba (Estudiante, Egresado o Profesional). 2) Filtra por horario o carrera. 3) Haz clic en "Postular" en la oferta que te interese y confirma tus datos.';
    }
    if (q.includes('estudiante') || q.includes('practica')) {
      return 'Tip para Estudiantes: Usa el módulo IA superior para filtrar ofertas por tu turno libre (Mañana o Tarde) y prioriza empresas que ofrezcan convenio de prácticas y mentoría.';
    }
    if (q.includes('egresado') || q.includes('junior') || q.includes('trainee')) {
      return 'Tip para Egresados: Destaca tus proyectos académicos, voluntariados o certificaciones. Las vacantes Trainee están diseñadas para perfiles sin experiencia formal previa.';
    }
    if (q.includes('profesional') || q.includes('senior') || q.includes('sueldo')) {
      return 'Tip para Profesionales: Revisa el Estimador de Banda Salarial en la parte superior para comparar tu rango de años de experiencia frente al mercado actual.';
    }
    return 'Puedo ayudarte con el proceso de postulación, validación de DNI, o darte consejos según tu perfil (Estudiante, Egresado o Profesional). ¿Sobre qué tema deseas consultar?';
  }

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;

    appendMessage(text, 'user');
    chatInput.value = '';

    setTimeout(() => {
      appendMessage(getBotReply(text), 'bot');
    }, 350);
  });

  document.querySelectorAll('.chip-btn').forEach(chip => {
    chip.addEventListener('click', () => {
      const q = chip.getAttribute('data-q');
      appendMessage(q, 'user');
      setTimeout(() => appendMessage(getBotReply(q), 'bot'), 300);
    });
  });
}

// ============================================================================
// 10. INICIALIZACIÓN GENERAL
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  initAccessibilityControls();
  initAuthGateway();
  initDashboard();
  initApplicationScreen();
  initChatbot();
});