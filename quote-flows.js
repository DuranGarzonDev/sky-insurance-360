(() => {
  'use strict';

  const field = (key, label, type = 'text', options = {}) => ({ key, label, type, ...options });
  const select = (key, label, choices, options = {}) => field(key, label, 'select', { choices, ...options });
  const optional = (key, label, type = 'text', options = {}) => field(key, label, type, { optional: true, ...options });
  const money = (key, label, options = {}) => field(key, label, 'number', { money: true, placeholder: '$ 0', ...options });
  const multi = (key, label, choices, options = {}) => field(key, label, 'checkboxes', { choices, optional: true, ...options });
  const yesNo = (key, label, options = {}) => select(key, label, ['No', 'Sí'], options);
  const step = (title, ...fields) => ({ title, fields });
  const metaStep = (meta, ...fields) => ({ ...meta, fields });
  const choice = (label, description, steps, extra = {}) => ({ label, description, steps, ...extra });

  const contact = step('Tus datos',
    field('name', 'Nombre completo', 'text', { placeholder: 'Escribe tu nombre y apellido', group: 'contact', full: true }),
    field('phone', 'Celular / WhatsApp', 'tel', { placeholder: 'Ej. 300 123 4567', group: 'contact' }),
    field('email', 'Correo electrónico', 'email', { placeholder: 'nombre@correo.com', group: 'contact', optional: true }),
    field('consent', 'Autorizo el tratamiento de mis datos para gestionar esta solicitud.', 'consent', { group: 'contact' })
  );
  const company = [
    field('company', 'Nombre o razón social', 'text', { placeholder: 'Ej. Comercial La Esquina' }),
    field('nit', 'NIT o documento', 'text', { placeholder: 'Escribe el número' }),
    field('city', 'Ciudad o municipio', 'text', { placeholder: 'Ej. Bogotá D.C.' })
  ];
  const person = [
    select('person', '¿A quién quieres asegurar?', ['A mí', 'A otra persona', 'A mí y a mi familia']),
    field('birth', 'Fecha de nacimiento', 'date'),
    field('city', 'Ciudad de residencia', 'text', { placeholder: 'Escribe la ciudad' })
  ];
  const vehicleApplicant = (heroTitle, stepShort = 'Vehículo') => metaStep({
    title: 'Datos básicos',
    shortLabel: 'Datos básicos',
    heroTitle,
    heroSubtitle: 'Comienza tu cotización.',
    sectionTitle: 'Comencemos con tus datos',
    nextLabel: `Continuar a ${stepShort} →`
  },
    select('idType', 'Tipo de documento', ['Cédula de ciudadanía', 'Cédula de extranjería', 'NIT', 'Otro'], {
      help: 'Elige el documento del titular que aparecerá en la póliza: Cédula (CC/CE) para persona natural o NIT si el vehículo está a nombre de una empresa.'
    }),
    field('document', 'Número de documento', 'text', { placeholder: 'Número de documento' }),
    field('applicant', 'Nombres y apellidos o razón social', 'text', { placeholder: 'Nombre completo', full: true }),
    optional('birth', 'Fecha de nacimiento', 'date'),
    field('city', 'Ciudad de circulación', 'text', { placeholder: 'Ej. Bogotá D.C.' }),
    optional('address', 'Dirección de residencia', 'text', { placeholder: 'Escribe tu dirección', full: true })
  );
  const vehicleContact = metaStep({
    title: 'Contacto',
    shortLabel: 'Contacto',
    heroTitle: 'Ya casi está listo.',
    heroSubtitle: 'Completa tus datos de contacto.',
    sectionTitle: 'Contacto y documentos',
    nextLabel: 'Preparar borrador →',
    docs: [
      { key: 'doc_id', title: 'Documento de identidad', sub: 'Ambas caras' },
      { key: 'doc_prop', title: 'Tarjeta de propiedad', sub: 'Del vehículo' },
      { key: 'doc_camara', title: 'Cámara de comercio', sub: 'Solo si es NIT', when: ['idType', 'NIT'] }
    ]
  },
    field('phone', 'Celular / WhatsApp', 'tel', { placeholder: 'Número de celular' }),
    field('email', 'Correo electrónico', 'email', { placeholder: 'nombre@correo.com', optional: true }),
    field('consent', 'Autorizo el tratamiento de mis datos personales para gestionar esta solicitud.', 'consent', { full: true })
  );
  const individual = (heroTitle, vehicleNoun, stepShort, details, plateType = 'plate') => [
    vehicleApplicant(heroTitle, stepShort),
    metaStep({
      title: 'Información del vehículo',
      shortLabel: stepShort,
      heroTitle: 'Cada detalle cuenta.',
      heroSubtitle: `Cuéntanos sobre ${vehicleNoun}.`,
      sectionTitle: 'Información del vehículo',
      nextLabel: 'Continuar a Contacto →'
    },
      field('plate', 'Placa del vehículo', plateType, { placeholder: plateType === 'motoPlate' ? 'Ej. ABC12D' : 'Ej. ABC123', full: true }),
      field('year', 'Modelo (año)', 'year', { placeholder: 'Ej. 2022' }),
      yesNo('lien', '¿Tiene prenda financiera?', {
        chips: true,
        help: 'Indica si tu vehículo todavía está financiado con un banco o financiera (crédito prendario). Si existe prenda, la entidad suele figurar como beneficiaria en la póliza. Si ya es totalmente tuyo, elige "No".'
      }),
      ...details),
    vehicleContact
  ];
  const vehicle = {
    particular: {
      title: 'Autos particulares',
      badgeTop: 'AUTOS PARTICULARES',
      badgeBottom: 'Uso particular',
      img: 'assets/vehicles/particular.webp',
      heroTitle: 'Tu auto. Tu tranquilidad.',
      noun: 'tu vehículo',
      stepShort: 'Vehículo',
      sampleRef: 'SKY-000123',
      details: [
        optional('fasecolda', 'Marca, modelo o código Fasecolda', 'text', {
          placeholder: 'Escribe para buscar tu vehículo',
          full: true,
          help: 'El código Fasecolda identifica exactamente la marca, línea y versión de tu vehículo en Colombia para calcular su valor comercial. Si no lo sabes, escribe la marca y modelo.'
        }),
        yesNo('samePolicyholder', '¿Asegurado y tomador son la misma persona?', {
          chips: true,
          optional: true,
          help: 'El tomador es quien contrata y paga el seguro; el asegurado es el propietario o persona protegida. Marca "Sí" si tú eres ambos.'
        }),
        select('accessories', 'Accesorios', ['No tiene', 'Sí, registrar accesorios'], {
          chips: true,
          optional: true,
          help: 'Elementos adicionales que no venían de fábrica con el vehículo (película de seguridad, sonido, rines especiales, exploradoras, etc.) y que deseas proteger.'
        }),
        optional('accessoriesDetail', 'Detalle o valor de accesorios', 'text', { placeholder: 'Ej. Película de seguridad, sonido ($ 2.500.000)', full: true, when: ['accessories', 'Sí, registrar accesorios'] })
      ]
    },
    moto: {
      title: 'Motos',
      badgeTop: 'MOTOS',
      badgeBottom: 'Uso particular',
      img: 'assets/vehicles/moto.webp',
      heroTitle: 'Tu moto. Tu tranquilidad.',
      noun: 'tu moto',
      stepShort: 'Moto',
      sampleRef: 'SKY-M000123',
      plateType: 'motoPlate',
      details: []
    },
    taxi: {
      title: 'Taxis',
      badgeTop: 'TAXIS',
      badgeBottom: 'Servicio público',
      img: 'assets/vehicles/taxi.webp',
      heroTitle: 'Tu taxi. Tu tranquilidad.',
      noun: 'tu taxi',
      stepShort: 'Vehículo',
      sampleRef: 'SKY-T000123',
      details: [optional('company', 'Empresa afiliadora', 'text', { placeholder: 'Nombre de la empresa', full: true })]
    },
    publico: {
      title: 'Transporte público',
      badgeTop: 'TRANSPORTE PÚBLICO',
      badgeBottom: 'Servicio público',
      img: 'assets/vehicles/publico.webp',
      cover: true,
      heroTitle: 'Tu transporte. Tu respaldo.',
      noun: 'tu vehículo',
      stepShort: 'Vehículo',
      sampleRef: 'SKY-P000123',
      details: [
        optional('company', 'Empresa afiliadora', 'text', { placeholder: 'Nombre de la empresa' }),
        optional('capacity', 'Capacidad de pasajeros', 'number', {
          placeholder: 'Ej. 40',
          help: 'Número máximo de pasajeros autorizados en la tarjeta de operación o licencia de tránsito del vehículo.'
        })
      ]
    },
    pesado: {
      title: 'Vehículos de carga',
      badgeTop: 'VEHÍCULOS DE CARGA',
      badgeBottom: 'Vehículo de carga',
      img: 'assets/vehicles/pesado.webp',
      heroTitle: 'Tu carga. Tu tranquilidad.',
      noun: 'tu vehículo',
      stepShort: 'Vehículo',
      sampleRef: 'SKY-C000123',
      details: [optional('cargoClass', 'Tipo de carga', 'text', {
        placeholder: 'Ej. Carga seca, refrigerada',
        full: true,
        help: 'Tipo principal de mercancía que transporta el vehículo (carga seca, refrigerada, materiales, maquinaria, etc.).'
      })]
    }
  };
  const vehicleFlows = Object.fromEntries(Object.entries(vehicle).map(([key, cfg]) => [key, {
    world: 'vehiculo',
    bg: 'assets/city-master.webp?v=20261123',
    title: cfg.title,
    badgeTop: cfg.badgeTop,
    badgeBottom: cfg.badgeBottom,
    vehicleImg: cfg.img,
    vehicleCover: Boolean(cfg.cover),
    sampleRef: cfg.sampleRef,
    steps: individual(cfg.heroTitle, cfg.noun, cfg.stepShort, cfg.details, cfg.plateType || 'plate'),
    documentHint: 'Podrás compartir el documento de identidad, la tarjeta de propiedad y, si aplica, la Cámara de Comercio con tu asesor por WhatsApp.'
  }]));
  vehicleFlows.colectiva = {
    world: 'vehiculo',
    bg: 'assets/city-master.webp?v=20261123',
    title: 'Pólizas colectivas',
    badgeTop: 'PÓLIZAS COLECTIVAS',
    badgeBottom: 'Flotas y colectivos',
    vehicleImg: 'assets/vehicles/colectiva.webp',
    vehicleCover: false,
    sampleRef: 'SKY-F000123',
    steps: [
      vehicleApplicant('Tu flota. Tu respaldo.', 'Vehículos'),
      metaStep({
        title: 'Vehículos',
        shortLabel: 'Vehículos',
        heroTitle: 'Cada detalle cuenta.',
        heroSubtitle: 'Agrega los vehículos de tu solicitud.',
        sectionTitle: 'Vehículos de la flota',
        nextLabel: 'Continuar a Contacto →'
      }, field('fleet', 'Vehículos de la solicitud', 'fleet', {
        full: true,
        help: 'Agrega cada vehículo de la flota con su placa, año y si tiene prenda financiera (financiación vigente con banco o financiera).'
      })),
      vehicleContact
    ],
    documentHint: 'Ten a mano los documentos del solicitante y las tarjetas de propiedad de los vehículos para compartirlos con el asesor.'
  };

  const work = (label, ...extra) => metaStep({ title: 'Datos de la obra', subtitle: 'Describe el alcance, ubicación y fechas del proyecto.' },
    field('workType', 'Tipo de obra', 'text', { placeholder: 'Ej. Pavimentación vial, edificación' }),
    field('city', 'Municipio', 'text', { placeholder: 'Ej. Medellín' }),
    field('location', 'Dirección o tramo', 'text', { placeholder: 'Ubicación de la obra' }),
    money('contractValue', label, { placeholder: 'Valor en pesos' }),
    field('start', 'Fecha de inicio', 'date'),
    field('end', 'Fecha de terminación', 'date'),
    yesNo('started', '¿La obra ya empezó?'),
    field('percent', 'Avance actual (%)', 'number', { max: 100, when: ['started', 'Sí'] }),
    yesNo('neighbors', '¿Hay construcciones a menos de 20 m?'),
    yesNo('utilities', '¿Hay redes subterráneas en la zona?'),
    yesNo('traffic', '¿Trabajas con tráfico abierto?'), ...extra);

  const civilWork = work('Valor del contrato (COP)',
    money('requiredRc', 'RC exigida en el contrato (COP)', { placeholder: 'Valor en pesos' }),
    ...company.slice(0, 2), ...contact.fields.slice(0, 3));

  const civilCoverage = [
    'Predios, labores y operaciones', 'Contratistas y subcontratistas', 'Responsabilidad civil patronal',
    'Vehículos propios y no propios', 'Daños a propiedades vecinas', 'Redes subterráneas',
    'RC cruzada', 'Gastos médicos'
  ];
  const constructionCoverage = choices => metaStep({
    title: 'Coberturas y documentos',
    subtitle: 'Elige qué quieres cotizar y ten a mano los documentos de respaldo.',
    documents: ['Contrato o pliego', 'Presupuesto y cronograma', 'Acta de vecindad', 'Cámara de Comercio', 'RUT']
  },
    multi('coverage', 'Coberturas solicitadas', choices),
    money('liability', 'Límite solicitado de responsabilidad civil (COP)', { optional: true, placeholder: 'Valor en pesos' }),
    yesNo('claims', '¿Reclamos de terceros en los últimos 5 años?'),
    field('claimDetails', 'Describe las reclamaciones', 'textarea', { when: ['claims', 'Sí'] }),
    field('accurate', 'Declaro que la información suministrada es veraz (art. 1058 del Código de Comercio).', 'consent'),
    contact.fields[3]);

  const cargo = metaStep({ title: 'Cuéntanos qué mueves', shortTitle: 'Tu carga' },
    multi('goods', '¿Qué tipo de mercancía?', [
      'Carga general', 'Alimentos y perecederos', 'Refrigerados', 'Electrónicos y celulares',
      'Electrodomésticos', 'Materiales de construcción', 'Graneles', 'Contenedores',
      'Mercancías peligrosas', 'Maquinaria', 'Café, licores o tabaco', 'Otra'
    ], { chips: true, hint: 'Puedes marcar varias' }),
    select('route', '¿Por dónde la mueves?', ['Dentro de la ciudad', 'Entre ciudades', 'Importación', 'Exportación'], { chips: true }),
    money('maxValue', 'Valor máximo de la mercancía por envío (COP)', { placeholder: 'Escribe el valor en pesos' }),
    field('shipments', 'Cantidad aproximada de envíos al mes', 'number', { placeholder: 'Escribe el número de envíos' }),
    money('annual', 'Valor movilizado o facturado al año (COP)', { placeholder: 'Escribe el valor en pesos' }));

  const security = metaStep({ title: 'Seguridad e historial', shortTitle: 'Seguridad' },
    multi('security', 'Medidas de seguridad', [
      'GPS satelital', 'Escolta', 'Localización de vehículos', 'Puestos de control', 'Estudio de conductores'
    ], { chips: true, hint: 'Puedes marcar varias' }),
    yesNo('claims', '¿Has tenido pérdidas o robos en los últimos tres años?', { chips: true }),
    field('claimDetails', 'Cuándo sucedió, qué pasó y cuánto se perdió', 'textarea', { when: ['claims', 'Sí'] }),
    yesNo('existingPolicy', '¿Tienes póliza de transporte actualmente?', { chips: true }),
    field('insurer', 'Aseguradora actual', 'text', { when: ['existingPolicy', 'Sí'] }),
    field('expires', 'Vencimiento de tu póliza', 'date', { when: ['existingPolicy', 'Sí'] }));

  const carrier = metaStep({ title: 'Tu empresa', shortTitle: 'Tu empresa' },
    ...company,
    select('carrierScope', '¿Qué quieres asegurar?', ['Solo mi empresa', 'Mi empresa y mi flota'], { chips: true }));

  const fleet = {
    ...metaStep({ title: 'Tu flota', shortTitle: 'Tu flota' },
      field('fleetSize', 'Número de vehículos', 'number', { placeholder: 'Ej. 12' }),
      field('oldest', 'Modelo más antiguo', 'year', { placeholder: 'Ej. 2018' }),
      select('ownership', '¿De quién son los vehículos?', ['Todos de la empresa', 'Propios y vinculados', 'Vinculados o de terceros'], { chips: true }),
      multi('fleetCoverage', '¿Qué quieres cubrir?', ['Daños a la carga', 'Daños a terceros', 'Accidentes del conductor'], { chips: true })),
    when: ['carrierScope', 'Mi empresa y mi flota']
  };

  const transportCompany = metaStep({ title: 'Tu empresa', shortTitle: 'Tu empresa' }, ...company);
  const transportContact = metaStep({ title: 'Tus datos', shortTitle: 'Tus datos' }, ...contact.fields);

  window.SKY_QUOTE_FLOWS = {
    ...vehicleFlows,
    'vida-salud': {
      world: 'vida-salud',
      bg: 'assets/worlds/vida-salud.webp',
      title: 'Vida y Salud',
      heroKicker: 'PASO 1 DE 3 · ELIGE TU SEGURO',
      heroTitle: '¿Qué seguro quieres cotizar?',
      heroSub: 'Elige una opción para abrir su formulario.',
      countChoice: true,
      choices: [
        choice('Seguro de vida', 'Apoyo económico para tus beneficiarios.', [
          metaStep({ title: 'Cotiza tu seguro de vida', subtitle: 'Solicitud de cotización', icon: 'heart' },
            ...person,
            field('occupation', 'Ocupación u oficio actual', 'text', { placeholder: 'Ej. Docente' }),
            money('amount', '¿Cuánto deseas asegurar?', { optional: true, placeholder: 'Escribe el valor en pesos' }),
            field('advice', 'Necesito asesoría para elegir el monto', 'toggle', { optional: true }),
            ...contact.fields)
        ], { cta: 'Cotizar vida →', icon: 'heart', placement: 'left' }),
        choice('Seguro de salud', 'Planes para cubrir gastos médicos.', [
          metaStep({ title: 'Cotiza tu seguro de salud', subtitle: 'Completa los datos de la persona que quieres asegurar.', icon: 'plus' },
            ...person,
            select('care', 'Tipo de atención', ['Consultas y exámenes', 'Hospitalización', 'Protección integral']),
            optional('affiliation', 'Afiliación a salud', 'text', { placeholder: 'Ej. Régimen contributivo / EPS' }),
            field('family', 'Personas adicionales', 'family', { when: ['person', 'A mí y a mi familia'], optional: true }),
            ...contact.fields)
        ], { cta: 'Cotizar salud →', icon: 'plus', placement: 'right' }),
        choice('Accidentes personales', 'Apoyo económico si sufres un accidente cubierto.', [
          metaStep({ title: 'Cotiza accidentes personales', subtitle: 'Solicitud de cotización', icon: 'bolt' },
            ...person,
            field('occupation', 'Ocupación u oficio actual', 'text', { placeholder: 'Ej. Independiente' }),
            ...contact.fields)
        ], { cta: 'Cotizar accidentes →', icon: 'bolt', placement: 'bottom' })
      ]
    },
    pymes: {
      world: 'pymes',
      bg: 'assets/worlds/pymes.webp',
      sidebarKicker: 'MUNDO SKY / PYMES',
      title: 'Pymes y Comercio',
      steps: [
        metaStep({
          title: 'Datos del solicitante',
          subtitle: '¿Con quién hablamos?',
          heading: 'Datos de contacto',
          tipTitle: 'Ten tu documento a mano',
          tipText: 'Puede ser NIT, CC o CE.'
        },
          field('company', 'Nombre o razón social', 'text', { placeholder: 'Ej. Comercial La Esquina' }),
          select('idType', 'Tipo de documento', ['NIT', 'Cédula de ciudadanía', 'Cédula de extranjería']),
          field('nit', 'Número de documento', 'text', { placeholder: 'Escribe el número' }),
          field('name', 'Persona de contacto', 'text', { placeholder: 'Nombres y apellidos' }),
          field('email', 'Correo electrónico', 'email', { placeholder: 'Ej. contacto@negocio.com' }),
          field('phone', 'Celular', 'tel', { placeholder: 'Ej. 300 000 0000' })),
        metaStep({
          title: 'Tu negocio y tu local',
          subtitle: 'Cuéntanos sobre tu establecimiento.',
          heading: 'Información del negocio',
          tipTitle: 'Código CIIU',
          tipText: 'Lo encuentras en el RUT de tu negocio.'
        },
          field('activity', 'Actividad del negocio', 'text', { placeholder: 'Ej. Supermercado, ferretería' }),
          field('ciiu', 'Código CIIU', 'ciiu', { placeholder: '4 dígitos' }),
          field('city', 'Ciudad o municipio', 'text', { placeholder: 'Ej. Bogotá D.C.' }),
          field('address', 'Dirección del local', 'text', { placeholder: 'Dirección comercial' }),
          select('ownership', 'El local es', ['Propio', 'Arrendado']),
          yesNo('horizontal', '¿Está en propiedad horizontal?'),
          optional('material', 'Material de construcción', 'text', { placeholder: 'Concreto, ladrillo...' }),
          optional('buildingYear', 'Año aproximado', 'year'),
          optional('floors', 'Pisos del edificio', 'number'),
          optional('employees', 'Empleados', 'number'),
          money('sales', 'Ventas anuales aproximadas (COP)', { optional: true })),
        metaStep({
          title: 'Bienes y valores',
          subtitle: '¿Qué quieres asegurar?',
          heading: 'Declara el valor de tus bienes',
          tipTitle: 'Valores en pesos',
          tipText: 'Completa solo lo que cotizas.',
          sumMoney: true
        },
          ...['Edificio o local (si es propio)', 'Mejoras locativas', 'Muebles y enseres', 'Equipo eléctrico y electrónico', 'Maquinaria y equipo', 'Mercancías e inventario', 'Mercancía refrigerada', 'Dinero en efectivo en el local']
            .map((label, index) => money('asset' + index, label, { optional: true }))),
        metaStep({
          title: 'Coberturas de interés',
          subtitle: 'Personaliza tu protección.',
          heading: 'Selecciona las coberturas',
          tipTitle: 'A tu medida',
          tipText: 'Marca todas las coberturas que necesites consultar.'
        },
          multi('coverage', 'Selecciona lo que deseas consultar', [
            'Incendio y daños', 'Terremoto', 'Asonada, motín y huelga', 'Hurto con violencia', 'Hurto sin violencia',
            'Daños electrónicos', 'Daño de maquinaria', 'Mercancía refrigerada', 'Dinero', 'Robo a clientes',
            'Fraude de empleados', 'Lucro cesante', 'Responsabilidad civil', 'Transporte de mercancías',
            'Transporte de dinero', 'Asistencia para el negocio'
          ], { chips: true }),
          money('limit', 'Límite de responsabilidad civil (COP)', { optional: true }),
          optional('months', 'Meses de lucro cesante', 'number')),
        metaStep({
          title: 'Seguridad e historial',
          subtitle: 'Últimos detalles antes de revisar.',
          heading: 'Medidas de seguridad',
          tipTitle: 'Casi terminamos',
          tipText: 'En el siguiente paso podrás revisar y enviar tu solicitud.'
        },
          multi('protection', 'Protección del local', ['Alarma', 'Cámaras', 'Vigilancia privada', 'Rejas o cortinas', 'Extintores', 'Caja fuerte'], { chips: true }),
          yesNo('closed', '¿El local queda cerrado más de 15 días seguidos?'),
          yesNo('claims', '¿Has tenido pérdidas o reclamos en los últimos tres años?'),
          field('claimDetails', 'Detalle y valor aproximado', 'textarea', { when: ['claims', 'Sí'] }),
          optional('comments', 'Comentarios para el asesor', 'textarea'),
          contact.fields[3])
      ]
    },
    construccion: {
      world: 'construccion',
      bg: 'assets/worlds/construccion.webp',
      title: 'Obras Civiles y Construcción',
      heroKicker: 'OBRAS CIVILES',
      heroTitle: 'Elige la póliza',
      heroAccent: 'para tu obra',
      heroSub: 'Selecciona una opción para ver sus detalles.',
      legalNote: 'Sky Insurance es intermediario de seguros. Las pólizas las expide la aseguradora elegida.',
      choices: [
        choice('RC para contratos estatales', 'Licitaciones y procesos SECOP.', [
          metaStep({
            title: 'Póliza y contrato',
            subtitle: 'Confirma la póliza y completa los datos del contrato.',
            infoBanner: 'Puedes consultar el número de proceso en el pliego o en la ficha del proceso SECOP.'
          },
            field('contractor', 'Entidad contratante', 'text', { placeholder: 'Ej. Secretaría de Infraestructura' }),
            field('secop', 'Número de proceso SECOP', 'text', { placeholder: 'Escribe el número del proceso' })),
          civilWork,
          constructionCoverage(civilCoverage)
        ], { kicker: 'CONTRATO ESTATAL', tone: 'blue', icon: 'landmark' }),
        choice('RC para contratos privados', 'Empresas o propietarios privados.', [
          metaStep({
            title: 'Póliza y contrato',
            subtitle: 'Completa los datos básicos del contrato privado.'
          },
            field('contractor', 'Contratante', 'text', { placeholder: 'Empresa o propietario contratante' }),
            yesNo('additional', '¿El contratante debe figurar como asegurado adicional?')),
          civilWork,
          constructionCoverage(civilCoverage)
        ], { kicker: 'CONTRATO PRIVADO', tone: 'indigo', icon: 'doc' }),
        choice('Todo Riesgo Construcción', 'La obra y daños a terceros.', [
          metaStep({
            title: 'Datos del proyecto',
            subtitle: 'Identifica el proyecto y el solicitante de la póliza.'
          },
            field('project', 'Nombre del proyecto', 'text', { placeholder: 'Nombre de la obra' }),
            field('contractor', 'Quién contrata la obra', 'text', { placeholder: 'Entidad o contratante' }),
            field('builder', 'Quién ejecuta la obra', 'text', { placeholder: 'Constructora o contratista' }),
            field('nit', 'NIT del solicitante', 'text', { placeholder: 'Número de NIT' }),
            ...contact.fields.slice(0, 3)),
          work('Valor total de la obra (COP)'),
          constructionCoverage(['Daños materiales a la obra', 'Responsabilidad civil frente a terceros'])
        ], { kicker: 'PROYECTO DE OBRA', tone: 'amber', icon: 'crane' }),
        choice('RC general anual para constructoras', 'La operación de tu constructora.', [
          metaStep({
            title: 'Datos de la constructora',
            subtitle: 'Información general de tu empresa constructora.'
          }, ...company.slice(0, 2), ...contact.fields.slice(0, 3)),
          metaStep({
            title: 'Operación anual',
            subtitle: 'Cuéntanos el alcance anual de tus proyectos.'
          },
            field('activity', 'Actividades que realiza', 'text', { placeholder: 'Tipo de obras que ejecuta' }),
            field('cities', 'Ciudades donde opera', 'text', { placeholder: 'Principales ciudades' }),
            field('projects', 'Número aproximado de obras activas', 'number'),
            field('start', 'Inicio solicitado', 'date'),
            money('annual', 'Ingresos anuales (COP)', { optional: true }),
            yesNo('subcontractors', '¿Utiliza subcontratistas?')),
          constructionCoverage(civilCoverage.slice(0, 3))
        ], { kicker: 'OPERACIÓN ANUAL', tone: 'green', icon: 'calendar' })
      ],
      documentHint: 'Puedes compartir con el asesor el contrato o pliego, presupuesto, cronograma, acta de vecindad, Cámara de Comercio y RUT, según corresponda.'
    },
    transporte: {
      world: 'transporte',
      bg: 'assets/worlds/transporte.webp',
      headerKicker: 'LOGÍSTICA / MERCANCÍAS EN TRÁNSITO',
      chooserHeading: '¿Qué hace tu empresa?',
      title: 'Logística y Transporte',
      choices: [
        choice('Transportadora de carga', 'Movemos mercancía de nuestros clientes. Tenemos habilitación del MinTransporte.', [carrier, cargo, fleet, security, transportContact]),
        choice('Generador de carga', 'La mercancía es nuestra y contratamos a quien la transporte.', [transportCompany, cargo, security, transportContact]),
        choice('Operador logístico o agente de carga', 'Coordinamos envíos de terceros, nacionales o de comercio exterior.', [transportCompany, cargo, security, transportContact]),
        choice('Un envío puntual', 'Una mercancía en una ruta y fecha específicas.', [
          metaStep({ title: 'Carga y operación', shortTitle: 'Tu carga' },
            field('goods', '¿Qué mercancía vas a enviar?', 'text', { placeholder: 'Describe la mercancía' }),
            money('value', 'Valor total de la mercancía (COP)'),
            field('origin', 'Origen: ciudad y país', 'text', { placeholder: 'Ej. Buenaventura, Colombia' }),
            field('destination', 'Destino: ciudad y país', 'text', { placeholder: 'Ej. Bogotá, Colombia' }),
            field('departure', 'Fecha prevista de salida', 'date'),
            select('mode', 'Medio de transporte', ['Terrestre', 'Marítimo', 'Aéreo', 'Mixto'], { chips: true }),
            optional('packaging', 'Empaque, peso y bultos'),
            optional('carrier', 'Transportador')),
          transportContact
        ])
      ],
      documentHint: 'El asesor te orientará para compartir los soportes de la empresa, la carga o la flota según tu solicitud.'
    },
    'construccion-transporte': {
      title: 'Construcción y Transporte',
      choices: [
        { label: 'Obras civiles y Construcción', description: 'Cotiza una obra o su responsabilidad civil.', route: 'construccion' },
        { label: 'Logística y Transporte', description: 'Cotiza mercancías o una operación de transporte.', route: 'transporte' }
      ]
    }
  };
})();
