// Types
export interface TheoryTopicText {
  title: string;
  summary: string;
  bullets: readonly string[];
}

export interface TheoryTopic extends TheoryTopicText {
  id: string;
}

export interface TheoryCategory {
  id: string;
  title: string;
  topics: readonly TheoryTopic[];
}

// HTML / CSS
const htmlCssTopics = [
  {
    id: 'semantic-html',
    title: 'HTML semántico',
    summary:
      'Usar etiquetas con significado para que el contenido sea entendible por navegadores, buscadores y lectores de pantalla.',
    bullets: [
      'header, nav, main, article, section, aside y footer en lugar de divs genéricos.',
      'Un solo main por página y encabezados h1 a h6 en orden lógico.',
      'Preferir un elemento nativo (button, a) antes que ARIA.',
    ],
  },
  {
    id: 'data-attributes',
    title: 'Data-attributes',
    summary:
      'Atributos data-* para guardar datos propios en el HTML sin ensuciar el DOM con atributos inventados.',
    bullets: [
      'Se leen en JS con element.dataset (data-user-id → dataset.userId).',
      'Sirven como selectores en CSS: [data-state="open"].',
      'Son strings: convertir tipos al leerlos.',
    ],
  },
  {
    id: 'box-model',
    title: 'Modelo de caja CSS',
    summary:
      'Cada elemento es una caja formada por content, padding, border y margin.',
    bullets: [
      'box-sizing: border-box incluye padding y border dentro del width.',
      'El margin es el espacio externo y puede colapsar con hermanos o padres.',
      'Aplicar border-box globalmente evita sorpresas en los tamaños.',
    ],
  },
  {
    id: 'flexbox',
    title: 'Flexbox',
    summary:
      'Layout en una dimensión para alinear y distribuir elementos en fila o columna.',
    bullets: [
      'justify-content alinea en el eje principal; align-items en el eje cruzado.',
      'flex-grow, flex-shrink y flex-basis controlan cómo crecen o se achican los hijos.',
      'gap es la forma moderna de separar elementos.',
    ],
  },
  {
    id: 'css-grid',
    title: 'CSS Grid',
    summary:
      'Layout en dos dimensiones con filas y columnas explícitas.',
    bullets: [
      'grid-template-columns con fr y repeat(auto-fit, minmax(...)) para layouts responsive.',
      'grid-template-areas nombra regiones para leer el layout.',
      'Usar Grid para la estructura de página y Flexbox para componentes.',
    ],
  },
  {
    id: 'position',
    title: 'Position: static, relative, absolute, fixed',
    summary:
      'Cómo se posiciona un elemento respecto al flujo del documento y a sus ancestros.',
    bullets: [
      'static es el valor por defecto; relative desplaza sin sacar del flujo.',
      'absolute se posiciona respecto al ancestro posicionado más cercano.',
      'fixed se posiciona respecto al viewport y no se mueve al hacer scroll. sticky se pega al scroll.',
    ],
  },
  {
    id: 'media-queries',
    title: 'Media queries y viewport',
    summary:
      'Adaptar el diseño a distintos anchos de pantalla.',
    bullets: [
      'La meta viewport es obligatoria para que el móvil no escale la página.',
      'Enfoque mobile-first con min-width en cada breakpoint.',
      'Container queries para adaptar un componente a su contenedor, no al viewport.',
    ],
  },
  {
    id: 'cascade-specificity',
    title: 'Cascada y especificidad',
    summary:
      'Cómo el navegador decide qué regla aplica cuando varias coinciden.',
    bullets: [
      'Orden: origen, importancia, especificidad y orden en el archivo.',
      'Las capas (@layer) permiten controlar el orden sin subir especificidad.',
      'Evitar !important salvo casos muy puntuales.',
    ],
  },
] as const satisfies readonly TheoryTopic[];

// JavaScript / TypeScript
const javascriptTopics = [
  {
    id: 'scope-hoisting',
    title: 'Scope y hoisting',
    summary:
      'Dónde existe una variable y cuándo se declara en memoria antes de ejecutar el código.',
    bullets: [
      'var tiene scope de función y se hoistea con valor undefined.',
      'let y const tienen scope de bloque y no se pueden usar antes de declararse (TDZ).',
      'Las declaraciones de función se hoistean completas.',
    ],
  },
  {
    id: 'closures',
    title: 'Closures',
    summary:
      'Una función recuerda las variables del entorno donde fue creada.',
    bullets: [
      'Sirven para contadores privados, memoización y factories.',
      'Clásico problema de var dentro de un bucle con setTimeout.',
      'Cuidado con closures que retienen memoria innecesariamente.',
    ],
  },
  {
    id: 'higher-order-functions',
    title: 'Funciones de orden superior',
    summary:
      'Funciones que reciben funciones como argumento o devuelven otra función.',
    bullets: [
      'Base de middlewares en Express o Fastify, hooks y debounce / throttle.',
      'map, filter y reduce son higher-order functions.',
      'Permiten separar la lógica de la configuración.',
    ],
  },
  {
    id: 'event-loop',
    title: 'Event loop',
    summary:
      'Cómo se ejecuta el código asíncrono y en qué orden corren las tareas.',
    bullets: [
      'Call stack, cola de macrotareas (setTimeout) y cola de microtareas (promesas).',
      'Las microtareas se vacían antes de la siguiente macrotarea.',
      'Un bloqueo largo en el call stack congela la interfaz.',
    ],
  },
  {
    id: 'promises',
    title: 'Promesas',
    summary:
      'Objeto que representa un valor que estará disponible en el futuro.',
    bullets: [
      'Estados: pending, fulfilled y rejected.',
      'then encadena transformaciones; catch captura errores; finally siempre corre.',
      'Devolver una promesa dentro de then evita el anidamiento.',
    ],
  },
  {
    id: 'async-await',
    title: 'async / await',
    summary:
      'Sintaxis que escribe código asíncrono como si fuera secuencial.',
    bullets: [
      'Una función async siempre devuelve una promesa.',
      'Errores con try / catch.',
      'await en serie espera una por una; para paralelo, lanzar todas primero.',
    ],
  },
  {
    id: 'promise-combinators',
    title: 'Promise.all, allSettled, race y any',
    summary:
      'Combinadores para trabajar con varias promesas a la vez.',
    bullets: [
      'Promise.all falla si una falla; allSettled devuelve el estado de todas.',
      'Promise.race resuelve con la primera en terminar; any con la primera en cumplirse.',
      'Elegir según si un fallo parcial es aceptable.',
    ],
  },
  {
    id: 'destructuring',
    title: 'Desestructuración',
    summary:
      'Extraer valores de objetos y arrays en variables con una sola línea.',
    bullets: [
      'Se pueden renombrar propiedades y asignar valores por defecto.',
      'Funciona en parámetros de función y en bucles.',
      'Anidada puede volver el código difícil de leer.',
    ],
  },
  {
    id: 'spread-rest',
    title: 'Spread y rest',
    summary:
      'Operador ... para expandir valores o agruparlos.',
    bullets: [
      'Spread copia y combina arrays y objetos sin mutar los originales.',
      'Rest junta el resto de parámetros o propiedades en un array u objeto.',
      'La copia es superficial: los objetos anidados se comparten.',
    ],
  },
  {
    id: 'object-iteration',
    title: 'Object.keys, values y entries',
    summary:
      'Métodos para recorrer las propiedades propias de un objeto.',
    bullets: [
      'keys devuelve las claves, values los valores y entries pares [clave, valor].',
      'Solo incluyen propiedades enumerables propias.',
      'Combinar con map o for...of para iterar objetos.',
    ],
  },
  {
    id: 'object-building',
    title: 'Object.fromEntries y Object.assign',
    summary:
      'Construir objetos a partir de pares o combinar varios objetos.',
    bullets: [
      'fromEntries es la inversa de entries.',
      'assign copia propiedades al primer argumento, que se muta.',
      'Para no mutar: Object.assign({}, a, b) o spread.',
    ],
  },
  {
    id: 'map-set',
    title: 'Map y Set',
    summary:
      'Colecciones con claves de cualquier tipo y valores únicos.',
    bullets: [
      'Map acepta cualquier tipo como clave y mantiene el orden de inserción.',
      'Set guarda valores únicos, útil para eliminar duplicados.',
      'Búsqueda por clave en promedio O(1), mejor que un objeto para datos dinámicos.',
    ],
  },
  {
    id: 'default-rest-params',
    title: 'Parámetros por defecto y rest',
    summary:
      'Valores de respaldo y parámetros variables en funciones.',
    bullets: [
      'Un default se aplica solo cuando el argumento es undefined.',
      'El rest ...args recibe el resto de argumentos como array.',
      'Los defaults pueden referenciar parámetros anteriores.',
    ],
  },
  {
    id: 'bind-call-apply',
    title: 'bind, call y apply',
    summary:
      'Controlar explícitamente el valor de this en una función.',
    bullets: [
      'call invoca con argumentos separados; apply con un array.',
      'bind devuelve una nueva función con this fijado.',
      'Las arrow functions no tienen su propio this.',
    ],
  },
  {
    id: 'optional-chaining',
    title: 'Optional chaining y nullish coalescing',
    summary:
      'Acceder a propiedades que pueden no existir sin errores y dar valores por defecto.',
    bullets: [
      'obj?.prop y fn?.() cortan la cadena si hay null o undefined.',
      '?? usa el valor por defecto solo con null o undefined.',
      '|| también reemplaza 0, "" y false, lo que puede ser un bug.',
    ],
  },
  {
    id: 'ts-generics',
    title: 'TypeScript: genéricos',
    summary:
      'Escribir funciones y tipos reutilizables que mantienen la información del tipo.',
    bullets: [
      'Genéricos con restricciones (extends) y valores por defecto.',
      'Una función genérica infiere el tipo a partir de los argumentos.',
      'Evitar any: usar unknown y restringir.',
    ],
  },
  {
    id: 'ts-utility-types',
    title: 'TypeScript: utility types',
    summary:
      'Tipos predefinidos para transformar otros tipos.',
    bullets: [
      'Partial hace todas las propiedades opcionales; Required las hace obligatorias.',
      'Pick y Omit eligen o quitan propiedades.',
      'Record crea un objeto con claves y valores tipados.',
    ],
  },
  {
    id: 'ts-narrowing',
    title: 'TypeScript: narrowing y type guards',
    summary:
      'Reducir un tipo amplio a uno más específico dentro de un bloque de código.',
    bullets: [
      'typeof, in e instanceof reducen uniones.',
      'Un type guard es una función que devuelve un predicado de tipo (x is T).',
      'Uniones discriminadas con un campo literal permiten switch exhaustivo.',
    ],
  },
] as const satisfies readonly TheoryTopic[];

// React
const reactTopics = [
  {
    id: 'virtual-dom',
    title: 'DOM y Virtual DOM',
    summary:
      'El DOM es el árbol real del navegador; React mantiene una copia virtual para calcular cambios.',
    bullets: [
      'Al cambiar el estado, React genera un nuevo árbol virtual y lo compara con el anterior (diffing).',
      'Solo se actualizan en el DOM real los nodos que cambiaron.',
      'El Virtual DOM no es necesariamente más rápido que tocar el DOM a mano.',
    ],
  },
  {
    id: 'class-function-components',
    title: 'Componentes de clase y funcionales',
    summary:
      'Dos formas de definir componentes; hoy las funcionales con hooks son el estándar.',
    bullets: [
      'Los componentes de clase usan render() y métodos de ciclo de vida.',
      'Los funcionales con hooks reemplazan a las clases en código nuevo.',
      'Las error boundaries siguen siendo clases.',
    ],
  },
  {
    id: 'props',
    title: 'Props',
    summary:
      'Datos que un componente padre pasa a un hijo.',
    bullets: [
      'Son de solo lectura: el hijo no debe mutarlas.',
      'Se pueden pasar funciones para comunicar al padre.',
      'Usar desestructuración en la firma para leerlas claramente.',
    ],
  },
  {
    id: 'stateless-components',
    title: 'Componentes stateless',
    summary:
      'Componentes que no manejan estado propio y solo renderizan lo que reciben.',
    bullets: [
      'Son fáciles de testear y reutilizar.',
      'Separar presentación (stateless) de lógica (contenedores con estado).',
      'Ayudan a reducir re-renders innecesarios.',
    ],
  },
  {
    id: 'hoc',
    title: 'HOC (Higher-Order Components)',
    summary:
      'Función que recibe un componente y devuelve otro con funcionalidad extra.',
    bullets: [
      'Ejemplo: withAuth(Component) que protege una ruta.',
      'Pueden generar problemas de props que se pisan o "wrapper hell".',
      'Hoy en general se reemplazan por custom hooks.',
    ],
  },
  {
    id: 'hooks-rules',
    title: 'Hooks y sus reglas',
    summary:
      'Funciones que permiten usar estado y ciclo de vida en componentes funcionales.',
    bullets: [
      'Solo llamarlos en el nivel superior, nunca dentro de condiciones o bucles.',
      'Solo llamarlos desde componentes o desde otros custom hooks.',
      'Un custom hook empieza con use y reúne lógica reutilizable.',
    ],
  },
  {
    id: 'children-composition',
    title: 'children (composición)',
    summary:
      'La prop children permite pasar contenido anidado dentro de un componente.',
    bullets: [
      'Permite componentes contenedores genéricos (Card, Modal, Layout).',
      'Se puede combinar con props nombradas para varios "slots".',
      'Es preferible a configurar todo con props gigantes.',
    ],
  },
  {
    id: 'use-state',
    title: 'useState',
    summary:
      'Hook para guardar estado local que, al cambiar, vuelve a renderizar el componente.',
    bullets: [
      'Nunca mutar el estado: devolver un valor nuevo.',
      'Si el nuevo valor depende del anterior, usar la forma funcional setX(prev => ...).',
      'Las actualizaciones se agrupan (batching) y no son inmediatas.',
    ],
  },
  {
    id: 'use-effect',
    title: 'useEffect',
    summary:
      'Hook para sincronizar el componente con sistemas externos (red, DOM, timers).',
    bullets: [
      'El array de dependencias controla cuándo se vuelve a ejecutar.',
      'Devolver una función de cleanup para cancelar suscripciones o timers.',
      'No usarlo para derivar estado que puede calcularse en el render.',
    ],
  },
  {
    id: 'use-memo',
    title: 'useMemo',
    summary:
      'Memoiza el resultado de un cálculo costoso entre renders.',
    bullets: [
      'Recalcula solo cuando cambian sus dependencias.',
      'Úsalo cuando el cálculo es realmente costoso, no por defecto.',
      'Evita que objetos o arrays nuevos cambien referencia en cada render.',
    ],
  },
  {
    id: 'use-callback',
    title: 'useCallback',
    summary:
      'Memoiza una función entre renders para mantener la misma referencia.',
    bullets: [
      'Útil al pasar callbacks a hijos envueltos en React.memo.',
      'Es equivalente a useMemo(() => fn, deps).',
      'Sin memo en el hijo, no aporta beneficio.',
    ],
  },
  {
    id: 'context-api',
    title: 'Context API',
    summary:
      'Compartir datos entre componentes sin pasar props por cada nivel.',
    bullets: [
      'Se crea un Provider con un valor y los consumidores lo leen con useContext.',
      'Cada cambio de valor re-renderiza a todos los consumidores.',
      'Separar contextos por dominio para limitar re-renders.',
    ],
  },
  {
    id: 'react-performance',
    title: 'Performance en React',
    summary:
      'Técnicas para evitar re-renders y trabajo innecesario.',
    bullets: [
      'React.memo evita re-renderizar un hijo si sus props no cambian.',
      'Medir primero con React DevTools Profiler antes de optimizar.',
      'Virtualizar listas largas y dividir el código con lazy loading.',
    ],
  },
  {
    id: 'conditional-lists',
    title: 'Renderizado condicional y listas',
    summary:
      'Mostrar elementos según una condición y renderizar colecciones.',
    bullets: [
      'Ternario para elegir entre dos opciones; && para mostrar o no.',
      'Cuidado con && sobre números: 0 se renderiza como texto.',
      'Cada elemento de una lista necesita una key estable (no el índice si la lista cambia).',
    ],
  },
  {
    id: 'routing',
    title: 'Routing',
    summary:
      'Navegación entre vistas dentro de una aplicación de una sola página.',
    bullets: [
      'React Router define rutas, rutas anidadas y parámetros dinámicos.',
      'Los links cambian la URL sin recargar la página.',
      'Rutas protegidas se implementan con un componente que redirige si no hay sesión.',
    ],
  },
  {
    id: 'error-handling',
    title: 'Manejo de errores',
    summary:
      'Capturar errores de render para que no rompan toda la aplicación.',
    bullets: [
      'Error Boundary: componente de clase con componentDidCatch o getDerivedStateFromError.',
      'No captura errores en handlers de eventos ni en código asíncrono.',
      'Mostrar un fallback y registrar el error.',
    ],
  },
  {
    id: 'state-management',
    title: 'Gestión de estado: Context, Redux, Zustand y TanStack Query',
    summary:
      'Herramientas para compartir estado entre componentes según su tipo.',
    bullets: [
      'Context sirve para valores que cambian poco; Redux y Zustand para estado de cliente complejo.',
      'TanStack Query maneja estado del servidor: caché, reintentos y refetch.',
      'No todo el estado debe ir a un store global.',
    ],
  },
  {
    id: 'react-lazy',
    title: 'React.lazy',
    summary:
      'Cargar componentes bajo demanda para reducir el bundle inicial.',
    bullets: [
      'lazy(() => import(...)) divide el código en un chunk separado.',
      'Se usa junto con Suspense.',
      'Ideal para rutas o modales pesados.',
    ],
  },
  {
    id: 'suspense',
    title: 'Suspense',
    summary:
      'Muestra un fallback mientras un componente o dato aún no está listo.',
    bullets: [
      'Envuelve a componentes lazy o a datos con soporte de Suspense.',
      'El fallback se define con la prop fallback.',
      'Permite coordinar varios estados de carga en la UI.',
    ],
  },
  {
    id: 'debounce',
    title: 'Debounce',
    summary:
      'Retrasar una acción hasta que el usuario deja de escribir o interactuar.',
    bullets: [
      'Ejemplo: buscar en el servidor 300ms después de la última tecla.',
      'En React se implementa con useEffect y un setTimeout con cleanup, o con un hook propio.',
      'Diferente de throttle, que limita la frecuencia de ejecución.',
    ],
  },
] as const satisfies readonly TheoryTopic[];

// Backend / Node
const backendTopics = [
  {
    id: 'http-rest',
    title: 'HTTP y REST',
    summary:
      'Protocolo base de la web y convenciones para diseñar APIs predecibles.',
    bullets: [
      'GET y PUT son idempotentes; POST no lo es.',
      'Recursos en plural y versionado de la API.',
      'Endpoints de listado con paginación, filtros y orden.',
    ],
  },
  {
    id: 'http-status-codes',
    title: 'Códigos de estado HTTP',
    summary:
      'Números que indican el resultado de una request.',
    bullets: [
      '2xx éxito (200, 201, 204); 3xx redirección (301, 304).',
      '4xx error del cliente (400, 401, 403, 404, 409, 429).',
      '5xx error del servidor (500, 502, 503).',
    ],
  },
  {
    id: 'node-event-loop',
    title: 'Node.js: event loop',
    summary:
      'Node ejecuta JavaScript en un hilo y delega la E/S de forma asíncrona.',
    bullets: [
      'Operaciones síncronas o de CPU bloquean todas las requests.',
      'Worker threads sirven para trabajo de CPU intensivo.',
      'Nunca usar fs.readFileSync o similares en un handler de request.',
    ],
  },
  {
    id: 'streams',
    title: 'Streams',
    summary:
      'Procesar datos en pedazos sin cargar todo en memoria.',
    bullets: [
      'Tipos: readable, writable, duplex y transform.',
      'Backpressure: el productor espera cuando el consumidor va lento.',
      'pipeline() maneja errores y cierre de forma segura.',
    ],
  },
  {
    id: 'express-nest',
    title: 'Express y Nest: middlewares y módulos',
    summary:
      'Cómo se organiza el flujo de una request y cómo se conectan las piezas.',
    bullets: [
      'Middlewares en cadena para auth, logging, validación y errores.',
      'Nest organiza el código en módulos, controladores y providers.',
      'Inyección de dependencias por constructor en Nest facilita tests.',
    ],
  },
  {
    id: 'input-validation',
    title: 'Validación de entrada',
    summary:
      'Verificar que los datos que llegan al servidor sean correctos antes de procesarlos.',
    bullets: [
      'Nunca confiar en la validación del frontend.',
      'Librerías como Zod, Joi o class-validator definen el esquema.',
      'Devolver 400 con los errores de validación.',
    ],
  },
  {
    id: 'auth-jwt-sessions',
    title: 'Autenticación: JWT y sesiones',
    summary:
      'Formas de identificar al usuario en requests posteriores al login.',
    bullets: [
      'Sesiones: el servidor guarda el estado y el cliente tiene un id en cookie.',
      'JWT: token firmado que el servidor verifica sin consultar la base.',
      'Guardar cookies con httpOnly, secure y SameSite.',
    ],
  },
  {
    id: 'oauth-oidc',
    title: 'OAuth 2.0 y OpenID Connect',
    summary:
      'Estándares para delegar el login a un proveedor externo.',
    bullets: [
      'OAuth 2.0 delega permisos (access token); OIDC agrega identidad (id token).',
      'Authorization code flow con PKCE para aplicaciones web y móviles.',
      'Nunca exponer el client secret en el frontend.',
    ],
  },
  {
    id: 'sql-indexes',
    title: 'SQL e índices',
    summary:
      'Modelar datos relacionales y acelerar consultas con índices.',
    bullets: [
      'Claves primarias y foráneas; normalización para evitar duplicados.',
      'Los índices aceleran lecturas pero cuestan en escrituras y espacio.',
      'EXPLAIN muestra si una consulta usa el índice esperado.',
    ],
  },
  {
    id: 'transactions-acid',
    title: 'Transacciones y ACID',
    summary:
      'Agrupar operaciones para que se completen todas o ninguna.',
    bullets: [
      'Atomicidad, consistencia, aislamiento y durabilidad.',
      'Niveles de aislamiento: read committed, repeatable read, serializable.',
      'Mantener las transacciones cortas para no bloquear a otros.',
    ],
  },
  {
    id: 'nosql',
    title: 'NoSQL: documentos y clave-valor',
    summary:
      'Bases no relacionales para escalar escrituras o modelar datos sin esquema fijo.',
    bullets: [
      'Documentos (MongoDB) para datos anidados que se leen juntos.',
      'Clave-valor (Redis) para caché y sesiones.',
      'Consistencia eventual y el teorema CAP como trade-off.',
    ],
  },
  {
    id: 'orm-n-plus-one',
    title: 'ORM y problema N+1',
    summary:
      'Herramientas que mapean tablas a objetos y el error de consultas repetidas.',
    bullets: [
      'N+1: una consulta para la lista y una por cada elemento para su relación.',
      'Solucionarlo con eager loading o joins.',
      'Revisar el SQL generado por el ORM con logs.',
    ],
  },
  {
    id: 'caching',
    title: 'Caché',
    summary:
      'Guardar resultados costosos para responder más rápido y reducir carga.',
    bullets: [
      'TTL define cuánto dura un valor guardado.',
      'Invalidar la caché al cambiar el dato es lo más difícil.',
      'Cache-aside: leer de caché y, si no está, consultar la base y guardar.',
    ],
  },
  {
    id: 'queues-jobs',
    title: 'Colas y jobs',
    summary:
      'Procesar tareas lentas en segundo plano, fuera de la request.',
    bullets: [
      'Herramientas: RabbitMQ, SQS, BullMQ.',
      'Reintentos con backoff exponencial y una cola de mensajes fallidos.',
      'Los consumidores deben ser idempotentes porque un mensaje puede llegar dos veces.',
    ],
  },
  {
    id: 'graphql',
    title: 'GraphQL',
    summary:
      'API con un solo endpoint donde el cliente pide exactamente los campos que necesita.',
    bullets: [
      'Problema N+1 resuelto con DataLoader.',
      'Limitar profundidad y costo de las consultas.',
      'Schema y resolvers definen qué se puede consultar.',
    ],
  },
  {
    id: 'websockets',
    title: 'WebSockets',
    summary:
      'Conexión bidireccional persistente entre cliente y servidor.',
    bullets: [
      'Útil para chat, notificaciones y datos en tiempo real.',
      'Hay que manejar reconexión y autenticación de la conexión.',
      'Server-Sent Events sirve si solo el servidor envía datos.',
    ],
  },
  {
    id: 'rate-limiting',
    title: 'Rate limiting',
    summary:
      'Limitar cuántas requests puede hacer un cliente en un período.',
    bullets: [
      'Algoritmos comunes: token bucket y sliding window.',
      'Devolver 429 con el header Retry-After.',
      'Aplicar límites por usuario o IP, y más estrictos a login.',
    ],
  },
  {
    id: 'idempotency',
    title: 'Idempotencia',
    summary:
      'Que repetir la misma operación produzca el mismo resultado.',
    bullets: [
      'Clave de idempotencia (Idempotency-Key) en POST de pagos.',
      'Evita cobros duplicados si el cliente reintenta por timeout.',
      'El servidor guarda la respuesta de la primera ejecución.',
    ],
  },
] as const satisfies readonly TheoryTopic[];

// Transversal / Others
const transversalTopics = [
  {
    id: 'polling-sse',
    title: 'Polling, long polling y SSE',
    summary:
      'Formas de obtener datos actualizados sin que el usuario recargue.',
    bullets: [
      'Polling: el cliente consulta cada cierto tiempo; simple pero gasta recursos.',
      'Long polling: el servidor responde cuando hay novedades.',
      'WebSockets o SSE para tiempo real con menos overhead.',
    ],
  },
  {
    id: 'cors',
    title: 'CORS',
    summary:
      'Mecanismo del navegador que controla qué orígenes pueden leer respuestas de otro dominio.',
    bullets: [
      'Las requests complejas hacen un preflight OPTIONS antes.',
      'El servidor responde con Access-Control-Allow-Origin y otros headers.',
      'CORS protege al usuario en el navegador; no reemplaza la autenticación del servidor.',
    ],
  },
  {
    id: 'ssr-ssg',
    title: 'SSR y SSG',
    summary:
      'Generar el HTML en el servidor o en el build, en lugar de en el navegador.',
    bullets: [
      'SSR renderiza en cada request: contenido siempre actualizado.',
      'SSG genera las páginas al compilar: muy rápido, ideal para contenido estático.',
      'Hydration: React toma el HTML generado y le agrega interactividad.',
    ],
  },
  {
    id: 'core-web-vitals',
    title: 'Core Web Vitals',
    summary:
      'Métricas de Google para medir la experiencia de carga e interacción.',
    bullets: [
      'LCP: tiempo hasta pintar el contenido principal.',
      'INP: respuesta a las interacciones del usuario.',
      'CLS: estabilidad visual; evitar elementos que se mueven al cargar.',
    ],
  },
  {
    id: 'owasp',
    title: 'Seguridad web: OWASP',
    summary:
      'Lista de los riesgos más comunes en aplicaciones web y cómo mitigarlos.',
    bullets: [
      'Inyección SQL: usar consultas parametrizadas.',
      'Control de acceso roto: verificar permisos en cada endpoint.',
      'Secretos en variables de entorno, nunca en el código.',
    ],
  },
  {
    id: 'xss-csrf',
    title: 'XSS y CSRF',
    summary:
      'Dos ataques frecuentes: ejecutar código ajeno en el navegador y hacer requests en nombre del usuario.',
    bullets: [
      'XSS: escapar la salida y evitar innerHTML con datos del usuario.',
      'CSRF: tokens anti-CSRF y cookies SameSite.',
      'Una Content Security Policy reduce el impacto del XSS.',
    ],
  },
  {
    id: 'git',
    title: 'Git: ramas, merge y rebase',
    summary:
      'Cómo integrar cambios sin perder historial y sin conflictos innecesarios.',
    bullets: [
      'Merge conserva el historial; rebase reescribe los commits para una historia lineal.',
      'No hacer rebase sobre ramas compartidas.',
      'Commits atómicos con mensajes claros.',
    ],
  },
  {
    id: 'docker-ci-cd',
    title: 'Docker y CI/CD',
    summary:
      'Empaquetar la aplicación y automatizar pruebas y despliegues.',
    bullets: [
      'Imagen (plantilla) frente a contenedor (instancia).',
      'Multi-stage builds para imágenes más chicas.',
      'Pipeline: build, test, lint y deploy automáticos.',
    ],
  },
  {
    id: 'solid',
    title: 'Principios SOLID',
    summary:
      'Cinco principios para que el código sea fácil de cambiar y extender.',
    bullets: [
      'Responsabilidad única y abierto/cerrado.',
      'Sustitución de Liskov e inversión de dependencias.',
      'Segregación de interfaces: mejor muchas interfaces chicas.',
    ],
  },
  {
    id: 'design-patterns',
    title: 'Patrones de diseño',
    summary:
      'Soluciones probadas a problemas recurrentes de diseño.',
    bullets: [
      'Factory crea objetos sin exponer la lógica de construcción.',
      'Observer notifica cambios a suscriptores (base de eventos).',
      'Strategy intercambia algoritmos sin cambiar el código cliente.',
    ],
  },
  {
    id: 'architecture',
    title: 'Arquitectura: monolito vs microservicios',
    summary:
      'Elegir cuántos despliegues y equipos conviene según el tamaño del problema.',
    bullets: [
      'El monolito modular es un buen punto de partida.',
      'Microservicios agregan complejidad: red, datos distribuidos y observabilidad.',
      'Dividir por dominio de negocio, no por capas técnicas.',
    ],
  },
  {
    id: 'testing',
    title: 'Testing: pirámide y mocks',
    summary:
      'Cuántas pruebas de cada tipo conviene escribir y cuándo usar mocks.',
    bullets: [
      'Muchos unit tests, algunos de integración y pocos end-to-end.',
      'Mockear dependencias externas, no la lógica propia.',
      'Tests que describen comportamiento, no detalles de implementación.',
    ],
  },
  {
    id: 'observability',
    title: 'Logging y observabilidad',
    summary:
      'Cómo saber qué pasa en producción antes de que el usuario lo reporte.',
    bullets: [
      'Logs estructurados con niveles y un id de correlación por request.',
      'Métricas (latencia, errores, tráfico) y alertas sobre ellas.',
      'Trazas distribuidas para seguir una request entre servicios.',
    ],
  },
] as const satisfies readonly TheoryTopic[];

// Entrevista / soft skills
const interviewTopics = [
  {
    id: 'system-design',
    title: 'System design: cómo responder',
    summary:
      'Un marco para estructurar cualquier pregunta de diseño de sistemas.',
    bullets: [
      'Aclarar requisitos funcionales y no funcionales antes de diseñar.',
      'Estimar tráfico, almacenamiento y ancho de banda.',
      'Diseñar la API y el modelo de datos, y luego los cuellos de botella.',
    ],
  },
  {
    id: 'scale-estimates',
    title: 'Estimaciones de escala',
    summary:
      'Hacer números aproximados para justificar decisiones de arquitectura.',
    bullets: [
      'Usuarios diarios a requests por segundo, con un factor de pico.',
      'Tamaño de un registro multiplicado por la cantidad de registros.',
      'Redondear y decir los supuestos en voz alta.',
    ],
  },
  {
    id: 'behavioral-star',
    title: 'Preguntas de comportamiento (STAR)',
    summary:
      'Responder experiencias pasadas con una estructura clara.',
    bullets: [
      'Situación, tarea, acción y resultado.',
      'Elegir ejemplos propios y concretos, con números cuando sea posible.',
      'Mencionar qué aprendiste y qué harías distinto.',
    ],
  },
  {
    id: 'technical-decisions',
    title: 'Explicar decisiones técnicas',
    summary:
      'Justificar una elección mostrando los trade-offs, no solo la opción elegida.',
    bullets: [
      'Describir las alternativas que consideraste y por qué las descartaste.',
      'Hablar de costos, riesgos y reversibilidad de la decisión.',
      'Adaptar el nivel de detalle a quien escucha.',
    ],
  },
] as const satisfies readonly TheoryTopic[];

export const theoryData = [
  { id: 'html-css', title: 'HTML / CSS', topics: htmlCssTopics },
  { id: 'javascript', title: 'JavaScript / TypeScript', topics: javascriptTopics },
  { id: 'react', title: 'React', topics: reactTopics },
  { id: 'backend', title: 'Backend / Node', topics: backendTopics },
  { id: 'transversal', title: 'Transversal / Others', topics: transversalTopics },
  { id: 'interview', title: 'Entrevista / soft skills', topics: interviewTopics },
] as const satisfies readonly TheoryCategory[];

export type TheoryCategoryId = (typeof theoryData)[number]['id'];
export type TheoryTopicId = (typeof theoryData)[number]['topics'][number]['id'];
