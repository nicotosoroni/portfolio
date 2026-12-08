// Types
export type DebuggingPriority = 'high' | 'medium' | 'low';

export interface DebuggingItem {
  title: string;
  summary: string;
  tag: string;
}

export interface DebuggingCategory {
  number: string;
  title: string;
  priority: DebuggingPriority;
  items: DebuggingItem[];
}

const item = (title: string, summary: string, tag: string): DebuggingItem => ({
  title,
  summary,
  tag,
});

export const debuggingData: DebuggingCategory[] = [
  {
    number: '01',
    title: 'Concurrencia y asincronía',
    priority: 'high',
    items: [
      item(
        'Race condition',
        'El resultado depende del orden en que se ejecutan o completan operaciones que compiten entre sí.',
        'Concurrencia'
      ),
      item(
        'Stale closure',
        'Una función conserva y utiliza valores capturados durante un render anterior.',
        'Closures'
      ),
      item(
        'Stale state',
        'Una actualización se calcula a partir de un valor de estado que ya no representa el valor más reciente.',
        'Estado'
      ),
      item(
        'Out-of-order responses',
        'Las respuestas de requests llegan en un orden distinto al de las solicitudes y una respuesta vieja pisa datos nuevos.',
        'Requests'
      ),
      item(
        'Memory leaks / recursos sin liberar',
        'Listeners, timers, subscriptions o referencias siguen activos cuando ya no deberían.',
        'Cleanup'
      ),
      item(
        'Unhandled promise rejection',
        'Una promesa falla y el rechazo no se captura ni se gestiona adecuadamente.',
        'Promises'
      ),
      item(
        'Errores en promise chaining',
        'Se pierde el retorno de una promesa o no se propaga correctamente un resultado o error.',
        'Promises'
      ),
      item(
        'Async effect sin control',
        'Una operación iniciada por un efecto continúa aunque sus resultados ya no sean relevantes; puede requerir cancelación o invalidación.',
        'useEffect · AbortController'
      ),
    ],
  },
  {
    number: '02',
    title: 'Estado y renderizado',
    priority: 'high',
    items: [
      item(
        'State mutation',
        'Se modifica directamente un objeto o array del estado en lugar de crear una nueva referencia.',
        'Inmutabilidad'
      ),
      item(
        'Incorrect state updates',
        'Se calcula el próximo estado con un valor capturado que puede estar desactualizado; a menudo se resuelve con actualización funcional.',
        'setState'
      ),
      item(
        'Missing dependencies',
        'Se omiten dependencias utilizadas por un efecto, memo o callback, generando valores obsoletos o comportamiento inesperado.',
        'Hooks'
      ),
      item(
        'Infinite render loop',
        'Un render provoca una actualización que vuelve a disparar el mismo ciclo indefinidamente.',
        'Render · Effects'
      ),
      item(
        'Unnecessary re-renders',
        'Se vuelven a renderizar componentes aunque el trabajo o los datos relevantes no hayan cambiado.',
        'Performance'
      ),
      item(
        'State duplication',
        'Se guarda en estado un dato que puede derivarse de otro, creando dos fuentes que pueden desincronizarse.',
        'Modelado de estado'
      ),
      item(
        'Derived state inconsistency',
        'El estado derivado no se actualiza de forma coherente cuando cambia su fuente original.',
        'Consistencia'
      ),
      item(
        'Batching assumptions',
        'Se asume un orden o momento de actualización distinto al que React garantiza en ese contexto.',
        'React 18+'
      ),
      item(
        'Conditional Hooks',
        'Se llama a Hooks dentro de condiciones, loops o funciones anidadas, rompiendo las Rules of Hooks.',
        'Rules of Hooks'
      ),
    ],
  },
  {
    number: '03',
    title: 'Hooks y ciclo de vida',
    priority: 'high',
    items: [
      item(
        'Effect dependencies incorrectas',
        'El array de dependencias no refleja los valores reactivos que el efecto utiliza.',
        'useEffect'
      ),
      item(
        'Effect en cada render',
        'El efecto se ejecuta repetidamente por dependencias ausentes o referencias que cambian en cada render.',
        'useEffect'
      ),
      item(
        'Missing cleanup',
        'No se remueven event listeners, intervalos, timeouts o subscriptions al limpiar el efecto.',
        'Cleanup'
      ),
      item(
        'Cleanup incorrecto',
        'La limpieza no corresponde al recurso creado o se ejecuta con supuestos incorrectos sobre el ciclo del efecto.',
        'Lifecycle'
      ),
      item(
        'Unnecessary effects',
        'Se usa useEffect para transformar datos o calcular valores que podrían obtenerse durante el render.',
        'Diseño de componentes'
      ),
      item(
        'Unstable effect dependencies',
        'Objetos o funciones recreados en cada render hacen que un efecto se vuelva a ejecutar innecesariamente.',
        'Identidad referencial'
      ),
      item(
        'Confusión entre ref y state',
        'Se usa useRef para datos que deben reflejarse en pantalla, o useState para valores que no requieren render.',
        'useRef · useState'
      ),
      item(
        'Hook order violation',
        'El orden de llamadas a Hooks cambia entre renders.',
        'Rules of Hooks'
      ),
    ],
  },
  {
    number: '04',
    title: 'Identidad y referencias',
    priority: 'high',
    items: [
      item(
        'Referential equality',
        'Se confunde igualdad de contenido con igualdad de referencia; React y sus herramientas suelen comparar referencias.',
        'JavaScript · React'
      ),
      item(
        'Unstable references',
        'Se crean objetos, arrays o funciones nuevos en cada render, invalidando comparaciones o memoizaciones.',
        'Referencias'
      ),
      item(
        'Incorrect React keys',
        'Las keys no son únicas o estables y React puede asociar el estado local al elemento equivocado.',
        'List rendering'
      ),
      item(
        'Index as key',
        'Usar el índice como key en listas que cambian de orden, se insertan o eliminan puede producir bugs de identidad.',
        'List rendering'
      ),
      item(
        'Shallow comparison pitfalls',
        'Una comparación superficial no detecta cambios internos si las referencias anidadas permanecen iguales.',
        'Comparaciones'
      ),
      item(
        'Shallow copy / nested mutation',
        'Se copia solo el nivel superior y luego se modifica una estructura anidada compartida por referencia.',
        'Inmutabilidad'
      ),
    ],
  },
  {
    number: '05',
    title: 'Arquitectura y flujo de datos',
    priority: 'medium',
    items: [
      item(
        'Prop drilling',
        'Se pasan props por muchos niveles que no necesitan consumir esos datos.',
        'Composición'
      ),
      item(
        'State lifting incorrecto',
        'El estado se ubica demasiado arriba o demasiado abajo respecto de los componentes que lo necesitan.',
        'State ownership'
      ),
      item(
        'Multiple sources of truth',
        'Más de una parte de la aplicación mantiene su propia versión del mismo dato.',
        'Arquitectura'
      ),
      item(
        'Stale cache',
        'Se muestran datos desactualizados almacenados en caché.',
        'Data fetching'
      ),
      item(
        'Cache invalidation',
        'Una mutación no actualiza ni invalida correctamente los datos cacheados relacionados.',
        'TanStack Query'
      ),
      item(
        'Context overuse',
        'Un contexto demasiado amplio provoca actualizaciones en consumidores que no necesitan todos esos datos.',
        'Context API'
      ),
      item(
        'Incorrect state ownership',
        'Un componente administra estado que debería pertenecer a otro nivel o a otra capa de la aplicación.',
        'Arquitectura'
      ),
    ],
  },
  {
    number: '06',
    title: 'Performance y optimización',
    priority: 'medium',
    items: [
      item(
        'Expensive computations',
        'Se repiten cálculos costosos durante renders donde sus entradas no cambiaron.',
        'useMemo'
      ),
      item(
        'Missing memoization',
        'No se evita trabajo costoso o renders evitables cuando la medición demuestra que la memoización ayuda.',
        'Memoization'
      ),
      item(
        'Over-memoization',
        'Se agregan useMemo, useCallback o memo sin beneficio real, aumentando complejidad y costos.',
        'Memoization'
      ),
      item(
        'Referential instability',
        'Referencias nuevas impiden que memoizaciones o comparaciones superficiales sean efectivas.',
        'Referencias'
      ),
      item(
        'Large bundle size',
        'El paquete inicial incluye más código del necesario y aumenta el tiempo de carga.',
        'Bundling'
      ),
      item(
        'Missing code splitting',
        'Se carga código de funcionalidades que podrían descargarse solo cuando se necesitan.',
        'Lazy loading'
      ),
      item(
        'Unvirtualized lists',
        'Se montan demasiados elementos de una lista larga al mismo tiempo.',
        'Virtualización'
      ),
    ],
  },
  {
    number: '07',
    title: 'Eventos y formularios',
    priority: 'medium',
    items: [
      item(
        'Stale event handler',
        'Un manejador de evento utiliza valores capturados en un render anterior.',
        'Closures'
      ),
      item(
        'Event propagation',
        'No se contempla cómo se propagan los eventos por la jerarquía del DOM.',
        'DOM events'
      ),
      item(
        'Missing preventDefault',
        'El navegador ejecuta la acción predeterminada, como enviar un formulario y recargar la página.',
        'Forms'
      ),
      item(
        'Double form submission',
        'Se procesa más de un envío por doble clic o por falta de control del estado de envío.',
        'Forms'
      ),
      item(
        'Controlled / uncontrolled mismatch',
        'Se mezclan incorrectamente inputs controlados por React y valores administrados por el DOM.',
        'Forms'
      ),
      item(
        'Debounce / throttle mistakes',
        'Se programa incorrectamente la frecuencia de ejecución de una función, o no se limpia el timer.',
        'Timers'
      ),
    ],
  },
  {
    number: '08',
    title: 'SSR, hidratación y JavaScript',
    priority: 'low',
    items: [
      item(
        'Hydration mismatch',
        'El HTML del servidor no coincide con el primer render del cliente.',
        'Next.js · SSR'
      ),
      item(
        'Browser API during SSR',
        'Se accede a window, document o localStorage en un entorno donde esas APIs no existen.',
        'SSR'
      ),
      item(
        'Non-deterministic rendering',
        'El resultado del render depende de fechas, valores aleatorios u otros datos que difieren entre servidor y cliente.',
        'SSR'
      ),
      item(
        'Suspense boundaries incorrectos',
        'Los límites de Suspense no están ubicados donde corresponde o se esperan comportamientos que no garantizan.',
        'Suspense'
      ),
      item(
        'Error Boundary limitations',
        'Se espera que un Error Boundary capture errores de event handlers o callbacks asíncronos; no los captura automáticamente.',
        'Error handling'
      ),
      item(
        'Event loop misunderstanding',
        'Se interpreta mal el orden entre código síncrono, microtasks y macrotasks.',
        'JavaScript'
      ),
      item(
        'Hoisting y Temporal Dead Zone',
        'Se accede a variables antes de su inicialización, o se interpreta incorrectamente cómo se elevan las declaraciones.',
        'JavaScript'
      ),
      item(
        'Type coercion',
        'Las conversiones implícitas de tipos producen comparaciones u operaciones inesperadas.',
        'JavaScript'
      ),
      item(
        'this binding',
        'Una función pierde el contexto de this esperado al ser pasada como callback o invocada de otra manera.',
        'JavaScript'
      ),
      item(
        'Floating-point precision',
        'La representación binaria de números decimales puede generar resultados como 0.1 + 0.2 !== 0.3.',
        'JavaScript'
      ),
    ],
  },
];
