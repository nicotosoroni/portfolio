// The examples are real files, so the compiler and the linter check them.
// Importing them with ?raw gives the source code to display.
import contactFormCode from './examples/ContactForm.tsx?raw';
import debouncedSearchCode from './examples/DebouncedSearch.tsx?raw';
import likeButtonCode from './examples/LikeButton.tsx?raw';
import modalCode from './examples/Modal.tsx?raw';
import orderSummaryCode from './examples/OrderSummary.tsx?raw';
import paginatedTableCode from './examples/PaginatedTable.tsx?raw';
import shoppingCartCode from './examples/ShoppingCart.tsx?raw';
import stopwatchCode from './examples/Stopwatch.tsx?raw';
import userPostsCode from './examples/UserPosts.tsx?raw';

export interface ComponentExample {
  id: string;
  title: string;
  summary: string;
  code: string;
  bullets: readonly string[];
}

export const componentExamples: readonly ComponentExample[] = [
  {
    id: 'debounced-search',
    title: '1. Buscador con debounce',
    summary:
      'Input que consulta una API cuando el usuario deja de escribir. Prueba useEffect, cleanup y AbortController.',
    code: debouncedSearchCode,
    bullets: [
      'El cleanup cancela el timer pendiente y también la request en vuelo.',
      'Abortar evita que una respuesta vieja pise a una más nueva.',
      'Un abort no es un error: no se le muestra al usuario.',
    ],
  },
  {
    id: 'shopping-cart',
    title: '2. Carrito con useReducer',
    summary:
      'Agregar, marcar, eliminar y calcular totales. Prueba useReducer y la lógica de transiciones.',
    code: shoppingCartCode,
    bullets: [
      'El reducer es una función pura: devuelve arrays y objetos nuevos, nunca muta.',
      'El total se deriva en el render; guardarlo en estado lo podría desincronizar.',
      'La unión discriminada de acciones hace que TypeScript valide cada dispatch.',
    ],
  },
  {
    id: 'contact-form',
    title: '3. Formulario de contacto',
    summary:
      'Validación, errores por campo y botón deshabilitado durante el envío. Prueba formularios controlados.',
    code: contactFormCode,
    bullets: [
      'El fieldset deshabilitado bloquea campos y botón; el guard evita el doble submit.',
      'validate es una función pura, fácil de testear sin renderizar nada.',
      'aria-invalid y aria-describedby conectan cada error con su campo.',
    ],
  },
  {
    id: 'stopwatch',
    title: '4. Temporizador',
    summary:
      'Iniciar, pausar y reiniciar. Prueba la limpieza de setInterval y el problema de stale closures.',
    code: stopwatchCode,
    bullets: [
      'Con setSeconds(seconds + 1) el contador se queda clavado en 1.',
      'El cleanup corre al pausar y al desmontar, así no quedan intervalos vivos.',
      'setInterval no es exacto: para precisión, calcular con Date.now().',
    ],
  },
  {
    id: 'user-posts',
    title: '5. Cargador de datos',
    summary:
      'Pide datos al montar, con loading, error, vacío y reintento. Cancela la request si cambia userId.',
    code: userPostsCode,
    bullets: [
      'Un único estado con status impide combinaciones imposibles, como loading y error a la vez.',
      'Reintentar solo incrementa attempt: el efecto se vuelve a ejecutar.',
      'fetch no rechaza con un 404 o un 500: hay que revisar response.ok.',
    ],
  },
  {
    id: 'paginated-table',
    title: '6. Tabla paginada con filtro',
    summary:
      'Filtro por nombre y paginación en el cliente. Prueba estado derivado y keys estables.',
    code: paginatedTableCode,
    bullets: [
      'La key es user.id: con el índice, React reutilizaría filas de otra página.',
      'Al filtrar se vuelve a la página 1 en el handler, sin un useEffect extra.',
      'Las filas visibles se derivan de query y page; no son otro estado.',
    ],
  },
  {
    id: 'order-summary',
    title: '7. Precios, fechas y porcentajes',
    summary:
      'Formateo consistente de datos visuales con Intl.NumberFormat e Intl.DateTimeFormat.',
    code: orderSummaryCode,
    bullets: [
      'Los formatters se crean una sola vez, fuera del componente, porque son costosos.',
      'Sin timeZone UTC, "2026-03-15" se vería como 14 de marzo en Argentina.',
      'El formato percent espera una proporción: 0.15 se muestra como 15%.',
    ],
  },
  {
    id: 'modal',
    title: '8. Modal',
    summary:
      'Cierre con Escape o clic afuera y manejo del foco. Prueba cleanup de listeners en document.',
    code: modalCode,
    bullets: [
      'El foco y el listener van en efectos separados: si onClose cambia, no se vuelve a mover el foco.',
      'Al cerrar, el foco vuelve al elemento que abrió el modal.',
      'Falta atrapar el foco con Tab: en producción, <dialog> con showModal() ya lo resuelve.',
    ],
  },
  {
    id: 'like-button',
    title: '9. Like con actualización optimista',
    summary:
      'Cambia el estado de inmediato y lo revierte si la request falla. Prueba rollback y operaciones en curso.',
    code: likeButtonCode,
    bullets: [
      'Se guarda el estado anterior para poder restaurarlo tal cual.',
      'El botón queda deshabilitado mientras guarda, así no se cruzan dos requests.',
      'React 19 ofrece useOptimistic para este mismo patrón.',
    ],
  },
];

export const reviewChecklist: readonly string[] = [
  'Estados de carga, error y vacío.',
  'Cleanup de timers, listeners y requests.',
  'Array de dependencias completo y sin trampas.',
  'Controles deshabilitados mientras haya una operación en curso.',
  'Keys estables en listas.',
  'Nombres semánticos y funciones pequeñas, sin sobrediseño.',
];
