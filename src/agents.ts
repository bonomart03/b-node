// ---------------------------------------------------------------------------
// Agentes de IA — conversaciones de ejemplo, paso a paso.
//
// Cada escenario es una conversación reconstruida sobre un sistema real del
// portfolio. Cada paso trae:
//   - lo que se ve en el chat (mensaje, llamada a herramienta o evento),
//   - `explain`: qué está pasando por detrás, en lenguaje claro,
//   - `state`: cómo cambia el sistema (se acumula paso a paso).
// Los nombres de clientes y comercios son ficticios.
// ---------------------------------------------------------------------------

export type ToolCall = {
  name: string
  args: string
  result: string
  status: 'ok' | 'error'
}

export type Step = {
  kind: 'user' | 'agent' | 'tool' | 'event'
  /** Texto del mensaje (user / agent / event). */
  text?: string
  time?: string
  tool?: ToolCall
  /** Etiqueta corta para la línea de tiempo. */
  label: string
  /** Explicación de lo que ocurre por detrás. */
  explain: string
  /** Cambios en el estado del sistema a partir de este paso. */
  state?: Record<string, string>
}

export type Scenario = {
  id: string
  tab: string
  title: string
  badge: string
  basedOn: { label: string; href: string }
  context: string
  chat: { name: string; subtitle: string; userLabel: string }
  tools: string[]
  steps: Step[]
}

export const agentPrinciples = [
  {
    title: 'Entiende',
    text: 'Lee el mensaje, recuerda la conversación y detecta qué se necesita, aunque esté escrito a las apuradas o con errores.',
  },
  {
    title: 'Decide',
    text: 'Elige qué herramienta usar: consultar la base, reservar, cobrar, avisar. Puede encadenar varias para resolver un solo pedido.',
  },
  {
    title: 'Actúa',
    text: 'Llama a las mismas APIs que usa el sistema. No tiene datos propios: todo lo que dice sale de la base de datos en ese momento.',
  },
  {
    title: 'Verifica',
    text: 'Revisa el resultado. Si algo falla (un turno que se ocupó, un cadete que no acepta), reintenta, ofrece alternativas o te pregunta.',
  },
]

export const agentRules = [
  'Nunca inventa datos: precios, horarios y disponibilidad se leen del sistema en cada consulta.',
  'Las acciones que cuestan plata o salen hacia clientes (bonos, envíos masivos, pagos) requieren tu confirmación.',
  'Permisos por rol: el agente del cliente no puede ver liquidaciones; el del dueño sí.',
  'Todo queda registrado: cada herramienta que usa el agente queda en un log auditable.',
  'Si no sabe o no puede, lo dice y deriva a una persona, en vez de improvisar.',
]

export const scenarios: Scenario[] = [
  // -------------------------------------------------------------------------
  {
    id: 'barberia',
    tab: 'Recepcionista 24/7',
    title: 'Un agente que atiende, agenda y evita los turnos perdidos',
    badge: 'Basado en demo real',
    basedOn: { label: 'Agente Golden + sistema de reservas', href: 'https://github.com/bonomart03/scraper-leads/blob/master/bookings.py' },
    context:
      'Barbería con 3 barberos y turnos de 30 minutos. El agente atiende el WhatsApp del local: responde, consulta la agenda real, reserva sin superposiciones, manda recordatorios y reprograma.',
    chat: { name: 'Barbería · Asistente', subtitle: 'WhatsApp · responde al instante', userLabel: 'Nico (cliente)' },
    tools: ['consultar_disponibilidad', 'reservar_turno', 'programar_recordatorio', 'reprogramar_turno'],
    steps: [
      {
        kind: 'user',
        time: 'Vie 23:47',
        text: 'hola! tienen turno mañana a las 11? corte y barba',
        label: 'Llega un mensaje fuera de horario',
        explain:
          'Son casi las 12 de la noche y el local está cerrado. Sin agente, este mensaje se contesta mañana… si es que alguien lo ve. El agente lo atiende en el momento.',
        state: { 'Mensajes fuera de horario': '1 atendido' },
      },
      {
        kind: 'tool',
        tool: {
          name: 'consultar_disponibilidad',
          args: 'fecha: "sáb 05/12", hora: "11:00", servicio: "corte + barba"',
          result: 'sin lugar → Lucas, Martín y Sofi ocupados a las 11:00',
          status: 'ok',
        },
        label: 'Consulta la agenda real',
        explain:
          'El agente no "supone" si hay lugar: consulta la base de datos de turnos. A las 11 los tres barberos están ocupados.',
        state: { 'Sáb 11:00': 'Completo (3/3)' },
      },
      {
        kind: 'tool',
        tool: {
          name: 'consultar_disponibilidad',
          args: 'fecha: "sáb 05/12", cerca_de: "11:00"',
          result: '10:30 → Sofi · 11:30 → Martín, Sofi · 12:00 → Lucas',
          status: 'ok',
        },
        label: 'Busca alternativas cercanas',
        explain:
          'En lugar de responder "no hay", busca los horarios libres más cercanos al que pidió el cliente. Es lo que haría una buena recepcionista.',
      },
      {
        kind: 'agent',
        text: '¡Hola! 👋 Mañana a las 11 está completo, pero tengo:\n• 10:30 con Sofi\n• 11:30 con Martín o Sofi\n• 12:00 con Lucas\nCorte + barba sale $8.500. ¿Cuál te queda mejor?',
        label: 'Ofrece opciones con precio',
        explain:
          'La respuesta tiene horarios y precio reales. El precio sale de la lista de servicios del sistema, no del modelo de lenguaje.',
      },
      {
        kind: 'user',
        time: 'Vie 23:49',
        text: '11:30 dale. soy Nico',
        label: 'El cliente elige',
        explain: 'El cliente confirma horario y nombre. El agente ya tiene todo lo necesario para reservar.',
      },
      {
        kind: 'tool',
        tool: {
          name: 'reservar_turno',
          args: 'sáb 05/12 11:30, barbero: Martín, cliente: "Nico", servicio: "corte + barba"',
          result: 'CONFLICTO: Martín acaba de ser reservado a las 11:30 por otro cliente (hace 2 s)',
          status: 'error',
        },
        label: 'Choque: otro cliente ganó el lugar',
        explain:
          'Mientras Nico escribía, otra persona reservó a Martín a las 11:30. La base de datos tiene una regla que impide dos turnos para el mismo barbero y la misma hora, así que rechaza la reserva. Nunca hay turno doble.',
        state: { 'Sáb 11:30 · Martín': 'Ocupado (otro cliente)' },
      },
      {
        kind: 'tool',
        tool: {
          name: 'reservar_turno',
          args: 'sáb 05/12 11:30, barbero: Sofi, cliente: "Nico", servicio: "corte + barba"',
          result: 'OK → turno #1042 confirmado',
          status: 'ok',
        },
        label: 'Se recupera solo y reserva con Sofi',
        explain:
          'El agente no le devuelve el problema al cliente: ve que a la misma hora sigue libre Sofi y reserva con ella. El cliente mantiene el horario que eligió.',
        state: { 'Turno #1042': 'Confirmado · Sáb 11:30 · Sofi', 'Sáb 11:30 · Sofi': 'Ocupado (Nico)' },
      },
      {
        kind: 'agent',
        text: 'Listo Nico ✅\nSábado 5/12 · 11:30 · Corte + barba con Sofi · $8.500\n(Martín se ocupó justo recién, así que te agendé con Sofi a la misma hora.)\nMañana a las 9 te mando un recordatorio.',
        label: 'Confirma con resumen claro',
        explain:
          'Confirma con todos los datos y es transparente: explica por qué cambió de barbero. Nada queda ambiguo.',
      },
      {
        kind: 'tool',
        tool: {
          name: 'programar_recordatorio',
          args: 'turno: #1042, enviar: "sáb 05/12 09:00"',
          result: 'OK → recordatorio en cola',
          status: 'ok',
        },
        label: 'Agenda el recordatorio',
        explain:
          'Los recordatorios reducen las ausencias (no-shows), que son plata perdida para el local. El agente lo programa solo.',
        state: { Recordatorios: '1 programado (sáb 09:00)' },
      },
      {
        kind: 'event',
        text: 'Sábado 09:00 — se dispara el recordatorio',
        label: 'Al otro día: recordatorio',
        explain: 'Pasa la noche. A la hora indicada el sistema despierta al agente para enviar el recordatorio.',
        state: { Recordatorios: 'Enviado (sáb 09:00)' },
      },
      {
        kind: 'agent',
        time: 'Sáb 09:00',
        text: '¡Buen día Nico! Te recuerdo tu turno de hoy a las 11:30 con Sofi 💈 ¿Venís? Respondé SÍ o CAMBIAR.',
        label: 'Pide confirmación',
        explain: 'El recordatorio pide una respuesta. Así el local sabe con tiempo si el cliente viene o no.',
      },
      {
        kind: 'user',
        time: 'Sáb 09:12',
        text: 'uh me surgió algo, se puede a la tarde?',
        label: 'El cliente necesita cambiar',
        explain: 'Sin el recordatorio, Nico probablemente no habría venido y el turno se perdía. Ahora se puede reprogramar a tiempo.',
      },
      {
        kind: 'tool',
        tool: {
          name: 'consultar_disponibilidad',
          args: 'fecha: "sáb 05/12", franja: "tarde", servicio: "corte + barba"',
          result: '16:00 → Lucas · 17:30 → Sofi',
          status: 'ok',
        },
        label: 'Consulta la tarde',
        explain: 'Vuelve a leer la agenda en ese momento (pudo haber cambiado desde anoche).',
      },
      {
        kind: 'agent',
        text: 'Sin problema. A la tarde tengo 16:00 con Lucas o 17:30 con Sofi. ¿Cuál preferís?',
        label: 'Ofrece la tarde',
        explain: 'Le da las opciones reales y deja que el cliente elija.',
      },
      {
        kind: 'user',
        text: '17:30 con Sofi',
        label: 'Elige 17:30',
        explain: 'El cliente prefiere seguir con la misma barbera.',
      },
      {
        kind: 'tool',
        tool: {
          name: 'reprogramar_turno',
          args: 'turno: #1042 → sáb 05/12 17:30, barbero: Sofi',
          result: 'OK → 17:30 reservado · 11:30 liberado',
          status: 'ok',
        },
        label: 'Reprograma y libera el horario',
        explain:
          'El cambio se hace de una sola vez: toma el nuevo horario y libera el de las 11:30. Si fallara la mitad, no se hace ninguna de las dos cosas. El horario liberado ya lo puede tomar otro cliente.',
        state: {
          'Turno #1042': 'Reprogramado · Sáb 17:30 · Sofi',
          'Sáb 11:30 · Sofi': 'Libre otra vez',
          'Sáb 17:30 · Sofi': 'Ocupado (Nico)',
        },
      },
      {
        kind: 'agent',
        text: 'Hecho ✅ Te pasé a las 17:30 con Sofi. Gracias por avisar, ¡te esperamos!',
        label: 'Cierra la conversación',
        explain:
          'Resultado: un turno que se hubiera perdido terminó en un cliente atendido y un horario libre para otro. Todo sin que nadie del local toque el teléfono.',
        state: { 'Turnos perdidos': '0' },
      },
    ],
  },

  // -------------------------------------------------------------------------
  {
    id: 'rotiseria',
    tab: 'Operaciones del negocio',
    title: 'Un agente que opera todo el sistema de pedidos y cadetes',
    badge: 'Concepto sobre sistema real',
    basedOn: { label: 'La Vieja Estación', href: 'https://github.com/bonomart03/servicio-cadeteria' },
    context:
      'La dueña de una rotisería le habla al agente como a un encargado. El agente usa las funciones que ya existen en el sistema: pantalla de cocina, despacho de cadetes, tarifa por lluvia, avisos por WhatsApp y liquidaciones.',
    chat: { name: 'Encargado IA · La Vieja Estación', subtitle: 'Panel interno · rol: dueña', userLabel: 'Dueña del local' },
    tools: ['resumen_turno', 'detalle_pedido', 'aplicar_bono_urgencia', 'reofertar_viaje', 'notificar_cliente', 'liquidaciones', 'programar_tarea'],
    steps: [
      {
        kind: 'user',
        time: '20:41',
        text: '¿cómo venimos esta noche?',
        label: 'La dueña pide un resumen',
        explain:
          'Una pregunta vaga. Para responderla bien, el agente tiene que mirar cocina, cadetes y clima a la vez. Es lo que haría un encargado.',
      },
      {
        kind: 'tool',
        tool: {
          name: 'resumen_turno',
          args: 'desde: "19:00"',
          result: '23 pedidos · 7 activos (4 en cocina, 2 en camino, 1 buscando cadete) · cadetes libres: 1 · lluvia: sí (tarifa ×1,3)',
          status: 'ok',
        },
        label: 'Lee el estado general',
        explain:
          'Consulta el mismo tablero que ve la cocina. Detecta algo importante: hay un pedido esperando cadete y llueve, así que hay pocos cadetes disponibles.',
        state: { 'Pedidos hoy': '23', Activos: '7', 'Buscando cadete': '1', Clima: 'Lluvia · tarifa ×1,3' },
      },
      {
        kind: 'tool',
        tool: {
          name: 'detalle_pedido',
          args: 'pedido: #318',
          result: '2 milanesas napolitanas · Ciudad Jardín (3,1 km) · listo hace 4 min · sin cadete hace 6 min · 2 ofertas rechazadas',
          status: 'ok',
        },
        label: 'Investiga el pedido trabado',
        explain:
          'Antes de responder, el agente mira el detalle del pedido con problemas: ya está cocinado, se enfría, y dos cadetes rechazaron el viaje.',
        state: { 'Pedido #318': 'Listo · sin cadete (6 min)' },
      },
      {
        kind: 'agent',
        text: 'Venimos bien: 23 pedidos desde las 19, 7 activos.\n\n⚠️ Un problema: el #318 (2 napolitanas a Ciudad Jardín) está listo hace 4 min y dos cadetes rechazaron el viaje. Con la lluvia hay 1 solo cadete libre.\n\n¿Le sumo el bono de urgencia ($500) para que lo acepten?',
        label: 'Resume y propone una acción',
        explain:
          'No se limita a dar números: encuentra el problema y propone una solución. Como el bono cuesta plata, pide permiso antes de aplicarlo.',
      },
      {
        kind: 'user',
        time: '20:42',
        text: 'sí dale. y avisale al cliente',
        label: 'La dueña aprueba',
        explain: 'Con la aprobación, el agente encadena varias acciones para resolver todo de una vez.',
      },
      {
        kind: 'tool',
        tool: {
          name: 'aplicar_bono_urgencia',
          args: 'pedido: #318, monto: $500',
          result: 'OK → ganancia del cadete: $3.420 → $3.920',
          status: 'ok',
        },
        label: 'Aplica el bono',
        explain:
          'El bono se suma a lo que gana el cadete por ese viaje y queda registrado para la liquidación del día.',
        state: { 'Pedido #318': 'Bono +$500 aplicado' },
      },
      {
        kind: 'tool',
        tool: {
          name: 'reofertar_viaje',
          args: 'pedido: #318',
          result: 'ofrecido a CAD-002 (a 1,2 km del local) · expira en 45 s',
          status: 'ok',
        },
        label: 'Vuelve a ofrecer el viaje',
        explain:
          'El sistema le ofrece el viaje al cadete libre más cercano al local, con 45 segundos para aceptar. Si no acepta, pasa al siguiente.',
      },
      {
        kind: 'tool',
        tool: {
          name: 'notificar_cliente',
          args: 'pedido: #318, aviso: "demora", minutos: 10',
          result: 'WhatsApp enviado al cliente',
          status: 'ok',
        },
        label: 'Avisa la demora al cliente',
        explain:
          'Usa el aviso de demora que ya tiene el sistema. El cliente sabe qué pasa antes de tener que preguntar.',
        state: { 'Cliente #318': 'Avisado (+10 min)' },
      },
      {
        kind: 'event',
        time: '20:42',
        text: 'CAD-002 aceptó el viaje del #318 (a los 18 s)',
        label: 'El cadete acepta',
        explain: 'Con el bono, el cadete acepta enseguida. El sistema lo asigna de forma segura: dos cadetes nunca pueden tomar el mismo viaje.',
        state: { 'Pedido #318': 'Asignado a CAD-002', 'Buscando cadete': '0' },
      },
      {
        kind: 'agent',
        text: 'Resuelto ✅ CAD-002 aceptó, llega al local en ~3 min. Al cliente le avisé que hay 10 min de demora por la lluvia.',
        label: 'Confirma el resultado',
        explain: 'Cierra el problema con datos concretos. Ninguna persona tuvo que llamar a cadetes ni escribirle al cliente.',
      },
      {
        kind: 'user',
        time: '22:55',
        text: 'cuánto le debo a los cadetes hoy?',
        label: 'Más tarde: pregunta por plata',
        explain:
          'Esta información es sensible. El agente la puede mostrar porque la que pregunta tiene rol de dueña. Un cadete o un cliente no podrían verla.',
      },
      {
        kind: 'tool',
        tool: {
          name: 'liquidaciones',
          args: 'fecha: "hoy"',
          result: 'CAD-001: 9 viajes $27.900 · CAD-002: 7 viajes $23.100 + $500 bono · CAD-003: 4 viajes $12.400 · comisión plataforma (20%): $15.850',
          status: 'ok',
        },
        label: 'Calcula liquidaciones',
        explain:
          'Las cuentas las hace el sistema, no la IA: cada viaje guarda cuánto ganó el cadete (80%) y cuánto la plataforma (20%). El agente solo las lee y las presenta.',
        state: { 'A pagar a cadetes': '$63.900', 'Comisión plataforma': '$15.850' },
      },
      {
        kind: 'agent',
        text: 'Hoy a los cadetes:\n• CAD-001 → $27.900 (9 viajes)\n• CAD-002 → $23.600 (7 viajes + $500 de bono)\n• CAD-003 → $12.400 (4 viajes)\nTotal: $63.900. Comisión del local: $15.850.\n\n¿Las marco como pagadas al cierre?',
        label: 'Presenta el detalle',
        explain: 'Muestra el desglose para que se pueda controlar, incluido el bono que se aprobó a las 20:42.',
      },
      {
        kind: 'user',
        text: 'sí, a las 23',
        label: 'Programa el cierre',
        explain: 'La dueña delega una tarea para más tarde.',
      },
      {
        kind: 'tool',
        tool: {
          name: 'programar_tarea',
          args: 'tarea: "cerrar_liquidaciones", hora: "23:00", confirmar_antes: sí',
          result: 'OK → programada · te pido confirmación a las 23:00',
          status: 'ok',
        },
        label: 'Agenda la tarea con control',
        explain:
          'Como marcar pagos es irreversible, el agente agenda la tarea pero pide un "sí" final antes de ejecutarla. Automatiza sin perder el control.',
        state: { 'Cierre de caja': 'Programado 23:00 (con confirmación)' },
      },
      {
        kind: 'agent',
        text: 'Agendado. A las 23:00 te mando el resumen final y, con tu OK, las marco como pagadas.',
        label: 'Cierra',
        explain:
          'En una noche, el agente detectó un problema antes que nadie, lo resolvió con 3 acciones coordinadas y preparó el cierre de caja. La dueña solo tuvo que decir "sí".',
      },
    ],
  },

  // -------------------------------------------------------------------------
  {
    id: 'prospeccion',
    tab: 'Ventas y prospección',
    title: 'Un agente que busca clientes, arma la propuesta y escribe el mensaje',
    badge: 'Basado en código real',
    basedOn: { label: 'Scraper de leads', href: 'https://github.com/bonomart03/scraper-leads' },
    context:
      'Un agente comercial que usa la herramienta de prospección: busca comercios en Google Maps, los puntúa, genera un boceto de sitio para cada uno y redacta el mensaje con IA. No envía nada sin aprobación.',
    chat: { name: 'Agente comercial', subtitle: 'Panel interno · rol: ventas', userLabel: 'Bono' },
    tools: ['buscar_en_maps', 'puntuar_leads', 'generar_mockup', 'redactar_mensaje', 'enviar_whatsapp', 'registrar_seguimiento'],
    steps: [
      {
        kind: 'user',
        time: 'Lun 10:05',
        text: 'buscame barberías en San Martín que no tengan web, armales una propuesta y preparame los mensajes',
        label: 'Un pedido con 3 tareas',
        explain:
          'Un solo mensaje con tres trabajos distintos: buscar, armar propuestas y redactar. El agente lo divide en pasos y los ejecuta en orden.',
      },
      {
        kind: 'tool',
        tool: {
          name: 'buscar_en_maps',
          args: 'rubro: "barberías", zona: "San Martín, Buenos Aires", máximo: 150',
          result: '132 comercios encontrados (nombre, rating, reseñas, web, teléfono)',
          status: 'ok',
        },
        label: 'Busca en Google Maps',
        explain: 'Recorre Google Maps y arma una base con los datos públicos de cada comercio.',
        state: { 'Comercios encontrados': '132' },
      },
      {
        kind: 'tool',
        tool: {
          name: 'puntuar_leads',
          args: 'criterio: sin web + muchas reseñas + buen rating',
          result: '38 sin sitio web · top 5 con puntaje 86–94 / 100',
          status: 'ok',
        },
        label: 'Puntúa a quién conviene contactar',
        explain:
          'No todos valen lo mismo. El mejor candidato es el que tiene muchos clientes (reseñas) pero no tiene sitio propio: hay demanda y hay una necesidad clara.',
        state: { 'Sin sitio web': '38', 'Seleccionados': '5 (puntaje ≥ 86)' },
      },
      {
        kind: 'tool',
        tool: {
          name: 'generar_mockup',
          args: 'leads: top 5',
          result: '5 bocetos de sitio generados (nombre, rubro, reseñas, botón de llamada)',
          status: 'ok',
        },
        label: 'Arma un boceto para cada uno',
        explain:
          'Para cada comercio crea un sitio de muestra con su nombre y sus reseñas. Así la propuesta no es "te hago una web": es "mirá cómo se vería la tuya".',
        state: { Bocetos: '5 listos' },
      },
      {
        kind: 'tool',
        tool: {
          name: 'redactar_mensaje',
          args: 'leads: top 5, tono: voseo cercano, extensión: 90–140 palabras',
          result: '5 borradores personalizados',
          status: 'ok',
        },
        label: 'Redacta con IA',
        explain:
          'Cada mensaje menciona datos reales del comercio (sus estrellas y reseñas) y el dolor concreto: clientes que no los encuentran en internet.',
        state: { Mensajes: '5 borradores' },
      },
      {
        kind: 'agent',
        text: 'Encontré 132 barberías; 38 no tienen web. Las 5 mejores oportunidades:\n1. Barbería El Andén — 4,9★ · 212 reseñas\n2. Corte Norte — 4,8★ · 167 reseñas\n3. La Esquina Barber — 4,8★ · 140 reseñas\n4. Navaja Club — 4,7★ · 131 reseñas\n5. Studio 22 — 4,7★ · 118 reseñas\n\nCada una tiene su boceto y su mensaje listos. No envío nada sin tu OK. ¿Querés ver el de El Andén?',
        label: 'Presenta resultados',
        explain:
          'Resume lo que hizo en números y deja claro que nada sale sin aprobación. (Los nombres de este ejemplo son ficticios.)',
      },
      {
        kind: 'user',
        text: 'sí, pero hacelo más corto y mencioná que pueden probar el agente de turnos',
        label: 'Pide ajustes',
        explain: 'El agente recibe feedback y corrige. No hay que volver a explicarle todo: recuerda el contexto.',
      },
      {
        kind: 'tool',
        tool: {
          name: 'redactar_mensaje',
          args: 'lead: "Barbería El Andén", máximo: 70 palabras, incluir: demo del agente de turnos',
          result: 'versión 2 lista (64 palabras)',
          status: 'ok',
        },
        label: 'Reescribe el mensaje',
        explain: 'Vuelve a redactar con las nuevas instrucciones, sin perder los datos del comercio.',
      },
      {
        kind: 'agent',
        text: '"¡Hola El Andén! Vi sus 4,9★ con 212 reseñas, se nota que la gente los elige 💈 Les armé un boceto de cómo se vería su web, con turnos online. Y si quieren, pueden probar ya mismo un asistente que responde WhatsApp y agenda turnos solo, 24/7. ¿Les paso el link para verlo?"\n\n¿Lo aplico a los 5 y los envío?',
        label: 'Muestra la versión final',
        explain: 'Muestra el mensaje completo antes de enviar. Lo que se manda es exactamente lo que se aprobó.',
      },
      {
        kind: 'user',
        text: 'perfecto, mandá los 5',
        label: 'Aprueba el envío',
        explain: 'Con la aprobación explícita, el agente pasa a enviar.',
      },
      {
        kind: 'tool',
        tool: {
          name: 'enviar_whatsapp',
          args: 'mensajes: 5, uno cada: 3 min',
          result: 'en cola: 10:20 · 10:23 · 10:26 · 10:29 · 10:32',
          status: 'ok',
        },
        label: 'Envía de forma espaciada',
        explain:
          'No manda todo de golpe: espacia los envíos para no parecer spam y evitar bloqueos de WhatsApp.',
        state: { Mensajes: '5 en cola de envío' },
      },
      {
        kind: 'tool',
        tool: {
          name: 'registrar_seguimiento',
          args: 'leads: 5, estado: "contactado", volver_a_escribir: 48 h si no responden',
          result: 'OK → 5 seguimientos agendados (miércoles 10:30)',
          status: 'ok',
        },
        label: 'Agenda el seguimiento',
        explain:
          'La mayoría de las ventas se cierran en el segundo contacto. El agente deja agendado el seguimiento para no perder a nadie.',
        state: { Seguimientos: '5 agendados (mié 10:30)' },
      },
      {
        kind: 'agent',
        text: 'Listo ✅ Los 5 mensajes salen entre las 10:20 y las 10:32. Si alguno responde te aviso al instante, y el miércoles a las 10:30 te propongo el seguimiento para los que no contesten.',
        label: 'Cierra',
        explain:
          'De un pedido de una línea salieron 132 comercios analizados, 5 propuestas personalizadas con boceto y un seguimiento agendado. Lo que antes era un día de trabajo, en minutos.',
      },
    ],
  },
]
