# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# MIND GARDEN
### Cultiva tus objetivos, una acción a la vez

**Versión:** 1.0  
**Estado:** Initial Untested Product (IUP)  
**Tipo de producto:** Aplicación web gamificada de productividad personal  
**Plataforma:** Web responsive  
**Idioma:** Español  
**Fecha:** Diciembre 2026

---

# 1. RESUMEN DEL PRODUCTO

## 1.1. Descripción

MIND GARDEN es una aplicación web que ayuda a las personas a convertir sus objetivos y pendientes en acciones concretas mediante una experiencia de jardín virtual.

Cada usuario crea tareas, las organiza y trabaja en ellas. Al completar actividades válidas, obtiene progreso que se representa visualmente en su jardín: semillas germinan, plantas crecen y algunas especies se desbloquean.

La aplicación combina herramientas de productividad con una metáfora visual de crecimiento. El jardín no debe avanzar por acciones ficticias ni por simplemente abrir la aplicación: el progreso se obtiene a partir de tareas y sesiones registradas.

## 1.2. Problema

Las personas suelen tener objetivos personales, académicos o creativos que les cuesta convertir en acciones consistentes. Las listas de pendientes tradicionales pueden sentirse repetitivas y no siempre muestran de manera clara el progreso acumulado.

Problemas identificados:

- Dificultad para empezar tareas.
- Pendientes poco claros o demasiado grandes.
- Falta de una representación visible del progreso.
- Dificultad para mantener la concentración.
- Desconocimiento del tiempo real dedicado a una actividad.
- Falta de retroalimentación sobre el avance.

## 1.3. Solución

MIND GARDEN ofrece un espacio donde el usuario puede:

1. Crear objetivos y dividirlos en tareas.
2. Organizar sus tareas por categoría, prioridad y fecha.
3. Seleccionar una tarea y realizar una sesión de enfoque.
4. Registrar automáticamente el tiempo y el resultado de la sesión.
5. Cultivar un jardín virtual con el progreso obtenido.
6. Consultar estadísticas de productividad.
7. Desbloquear nuevas plantas mediante logros verificables.

## 1.4. Propuesta de valor

**MIND GARDEN transforma el progreso de tus objetivos en un jardín visual que crece con cada acción completada.**

## 1.5. Objetivo general

Desarrollar una aplicación web funcional que permita a los usuarios organizar objetivos, ejecutar tareas y visualizar su progreso mediante un sistema de jardín virtual.

## 1.6. Objetivos específicos

- Facilitar la creación y organización de tareas.
- Reducir la fricción para iniciar una actividad.
- Permitir sesiones de enfoque medibles.
- Representar el progreso mediante plantas y etapas de crecimiento.
- Registrar datos reales de ejecución.
- Obtener evidencia de Product Performance mediante experimentos individuales.

---

# 2. USUARIOS OBJETIVO

## 2.1. Usuario principal

Personas de 16 años en adelante que desean organizar actividades personales, académicas o creativas.

Para el proyecto académico, el grupo de prueba recomendado son estudiantes universitarios.

## 2.2. Características

- Tiene varios objetivos o pendientes.
- Utiliza computadora o teléfono.
- Busca una forma visual de organizarse.
- Puede tener dificultades para iniciar o terminar actividades.
- Prefiere una interfaz clara y agradable.
- Desea observar su progreso a lo largo del tiempo.

## 2.3. User persona

**Nombre ficticio:** Alex  
**Edad:** 20 años  
**Ocupación:** Estudiante universitario

**Necesidades:**
- Organizar tareas de diferentes materias.
- Empezar actividades sin perder tiempo planificando.
- Concentrarse durante periodos definidos.
- Saber qué ha completado.
- Mantener una representación clara de su progreso.

**Frustraciones:**
- Tener muchas tareas pendientes.
- No saber cuál realizar primero.
- Abandonar actividades a mitad.
- Sentir que no avanza aunque trabaje.
- Usar varias herramientas para organizarse.

**Objetivo:** Completar sus actividades de forma consistente y visualizar su progreso.

---

# 3. ALCANCE DEL PRODUCTO

## 3.1. Secciones principales

La aplicación IUP tendrá cinco secciones conectadas:

1. **Mi jardín:** dashboard y representación visual del progreso.
2. **Semillas de objetivos:** creación y administración de objetivos y tareas.
3. **Invernadero:** temporizador y ejecución de sesiones de enfoque.
4. **Herbario:** colección de plantas y recompensas desbloqueadas.
5. **Mi evolución:** estadísticas y reportes de productividad.

## 3.2. Navegación

La aplicación utilizará un menú lateral en escritorio y una navegación adaptada en móvil.

Opciones:

- Mi jardín
- Semillas
- Invernadero
- Herbario
- Mi evolución
- Configuración

Todas las secciones deberán compartir los mismos datos y actualizarse cuando el usuario complete una tarea o sesión.

## 3.3. Alcance del IUP

Incluye:

- Creación, edición y eliminación de tareas.
- Categorías de objetivos.
- Selección de tareas para sesiones de enfoque.
- Temporizador funcional.
- Registro de sesiones.
- Sistema básico de crecimiento de plantas.
- Jardín virtual.
- Colección de plantas.
- Estadísticas.
- Captura experimental en snippets independientes.

No incluye en la primera versión:

- Aplicación móvil nativa.
- Integración con calendarios externos.
- Comunidad o jardines compartidos.
- Compras dentro de la aplicación.
- Inteligencia artificial para crear objetivos.
- Notificaciones push.
- Simulación avanzada de clima o ecosistemas.
- Sincronización con dispositivos de salud.

---

# 4. EXPERIENCIA PRINCIPAL DEL USUARIO

## 4.1. Flujo general

1. El usuario entra a MIND GARDEN.
2. Consulta su jardín y su progreso.
3. Crea un objetivo.
4. Divide el objetivo en tareas.
5. Selecciona una tarea pendiente.
6. Configura una sesión de enfoque.
7. Ejecuta la sesión.
8. Finaliza la sesión y registra el resultado.
9. El sistema actualiza la tarea y el jardín según las reglas.
10. El usuario consulta su evolución.

## 4.2. Principios de experiencia

- La interfaz debe ser sencilla y comprensible.
- El usuario debe poder iniciar una tarea con pocos pasos.
- Las instrucciones experimentales deben estar dentro del snippet.
- Las recompensas deben corresponder a acciones reales.
- No se debe penalizar al usuario por no utilizar la aplicación un día.
- El crecimiento visual debe ser consistente y explicable.
- Los reportes deben distinguir datos reales de información incompleta.

---

# 5. DISEÑO VISUAL

## 5.1. Dirección de arte

MIND GARDEN tendrá una estética cálida, tranquila, natural y ligeramente fantástica.

La interfaz debe sentirse como un pequeño refugio digital, no como un tablero empresarial.

Referencias visuales:

- Jardines ilustrados.
- Plantas en macetas.
- Formas orgánicas.
- Texturas suaves.
- Ilustraciones de semillas, hojas y flores.
- Tarjetas con bordes redondeados.
- Animaciones sutiles de crecimiento.

## 5.2. Paleta de colores

| Elemento | Color |
|---|---|
| Fondo principal | `#F7F5ED` |
| Verde principal | `#557A46` |
| Verde claro | `#DCE8D2` |
| Verde oscuro | `#304B35` |
| Terracota | `#C97B55` |
| Amarillo suave | `#E8C979` |
| Texto principal | `#2C352B` |
| Texto secundario | `#788071` |
| Superficie de tarjetas | `#FFFFFF` |
| Error | `#B94A48` |

## 5.3. Tipografía

- Encabezados: serif amigable o display orgánica.
- Texto de interfaz: sans-serif legible.
- Números del temporizador: tipografía monoespaciada o tabular.

## 5.4. Componentes visuales

- Sidebar.
- Barra superior.
- Tarjetas de objetivos.
- Tarjetas de tareas.
- Ilustración del jardín.
- Macetas y plantas.
- Indicadores de crecimiento.
- Temporizador.
- Modales.
- Formularios.
- Gráficas.
- Mensajes de éxito y error.
- Estados vacíos.

## 5.5. Responsive

En escritorio:
- Sidebar visible.
- Jardín amplio.
- Tarjetas organizadas en columnas.

En tablet:
- Sidebar compacta o colapsable.
- Grillas de dos columnas.

En móvil:
- Navegación inferior o menú compacto.
- Una columna.
- Botones grandes.
- Temporizador visible sin desplazamiento innecesario.

---

# 6. REQUERIMIENTOS FUNCIONALES POR SECCIÓN

# 6.1. SECCIÓN 1: MI JARDÍN

## Objetivo

Mostrar una representación visual del progreso del usuario y ofrecer acceso rápido a sus tareas.

## Elementos

### A. Encabezado

Mostrar:
- Logotipo MIND GARDEN.
- Saludo breve.
- Fecha actual.
- Acceso a configuración.

### B. Jardín principal

Mostrar un jardín ilustrado con plantas colocadas según el progreso del usuario.

Cada planta deberá tener:
- Identificador.
- Tipo de planta.
- Etapa de crecimiento.
- Fecha de desbloqueo.
- Tarea u objetivo relacionado, si aplica.

El jardín debe mostrar un estado vacío cuando el usuario aún no haya desbloqueado plantas.

### C. Indicadores

Mostrar:
- Tareas pendientes.
- Tareas completadas.
- Sesiones realizadas.
- Minutos de enfoque.
- Plantas cultivadas.

### D. Próxima acción

Mostrar una tarjeta que sugiera continuar una tarea pendiente, sin afirmar que el usuario debe trabajar en una actividad específica si no existe información suficiente.

Botones:
- Continuar tarea.
- Elegir tarea.
- Ir a semillas.

### E. Acciones rápidas

- Crear objetivo.
- Crear tarea.
- Iniciar enfoque.
- Ver herbario.

## Funcionalidades

- Actualizar el jardín con datos persistidos.
- Mostrar plantas desbloqueadas.
- Actualizar indicadores al completar tareas.
- Permitir seleccionar una planta para consultar detalles.
- Mostrar mensajes de progreso.
- Navegar a otras secciones.

## Criterios de aceptación

- El jardín debe reflejar únicamente el progreso registrado.
- Los indicadores deben coincidir con los datos de la base de datos.
- Los botones deben realizar la acción indicada.
- El estado vacío debe ofrecer una acción para comenzar.

---

# 6.2. SECCIÓN 2: SEMILLAS DE OBJETIVOS

## Objetivo

Permitir que el usuario cree objetivos y los divida en tareas pequeñas y ejecutables.

## A. Vista principal

Mostrar:
- Título “Semillas de objetivos”.
- Botón “Nueva semilla”.
- Filtros por estado.
- Filtros por categoría.
- Buscador.

## B. Objetivos

Cada objetivo tendrá:
- Nombre.
- Descripción.
- Categoría.
- Fecha objetivo opcional.
- Estado.
- Lista de tareas asociadas.
- Progreso porcentual.

Categorías sugeridas:
- Estudio.
- Creatividad.
- Bienestar.
- Personal.
- Otros.

## C. Crear objetivo

Campos:
- Nombre obligatorio.
- Descripción opcional.
- Categoría obligatoria.
- Fecha objetivo opcional.

Botones:
- Guardar objetivo.
- Cancelar.

## D. Crear tarea

Campos:
- Nombre obligatorio.
- Objetivo relacionado.
- Descripción opcional.
- Prioridad: baja, media o alta.
- Fecha de vencimiento opcional.
- Tiempo estimado en minutos.
- Estado inicial: pendiente.

## E. Acciones por tarea

- Ver detalles.
- Editar.
- Iniciar enfoque.
- Marcar como completada.
- Eliminar.

## F. Funcionalidades

- Crear objetivos.
- Editar objetivos.
- Archivar objetivos.
- Crear tareas.
- Editar tareas.
- Eliminar tareas.
- Completar tareas.
- Filtrar y buscar.
- Ordenar por prioridad o fecha.
- Mostrar progreso del objetivo.

## Criterios de aceptación

- Los formularios deben validar campos obligatorios.
- Los objetivos y tareas deben persistir.
- El progreso se calcula a partir de tareas completadas.
- El usuario debe poder completar una tarea sin iniciar una sesión, si así lo desea.
- La finalización manual debe registrarse como tal y distinguirse de una tarea completada mediante una sesión experimental.

---

# 6.3. SECCIÓN 3: INVERNADERO

## Objetivo

Permitir que el usuario ejecute una sesión de concentración vinculada a una tarea y registre su desempeño.

Este módulo será el principal candidato para el experimento individual de Product Performance.

## A. Pantalla de selección

Mostrar tareas pendientes con:
- Nombre.
- Categoría.
- Tiempo estimado.
- Prioridad.

El usuario selecciona una tarea antes de iniciar.

## B. Configuración de sesión

Opciones:
- 15 minutos.
- 25 minutos.
- 45 minutos.
- 60 minutos.
- Duración personalizada.

Mostrar:
- Tarea seleccionada.
- Planta que crecerá.
- Duración elegida.
- Botón “Comenzar”.

## C. Temporizador

Mostrar:
- Tiempo restante.
- Tiempo transcurrido.
- Nombre de la tarea.
- Estado de sesión.
- Ilustración de planta.

Controles:
- Iniciar.
- Pausar.
- Reanudar.
- Finalizar.
- Cancelar.

## D. Comportamiento del temporizador

- El tiempo debe calcularse usando marcas de tiempo, no únicamente decrementando un contador visual.
- Debe conservar el estado al cambiar de sección.
- Debe recuperarse correctamente después de una actualización de página.
- Al pausar, se debe registrar el momento de pausa.
- Al reanudar, se debe registrar el momento de reanudación.
- Una sesión cancelada no debe contabilizarse como completada.
- Una sesión finalizada debe guardar el tiempo real.

## E. Finalización de sesión

Al terminar, mostrar:
- Tiempo programado.
- Tiempo real.
- Estado de sesión.
- Tarea relacionada.
- Pregunta: “¿Completaste la tarea?”
- Botón “Sí, completar tarea”.
- Botón “Seguir trabajando después”.
- Botón “Volver al jardín”.

La respuesta del usuario debe registrarse como dato, no asumirse automáticamente.

## F. Crecimiento de planta

Reglas iniciales:

- Una sesión válida genera progreso de crecimiento.
- El crecimiento depende del tiempo de enfoque válido.
- Una tarea completada puede desbloquear una planta o una etapa.
- El sistema no debe otorgar recompensas por sesiones duplicadas.
- Los eventos cancelados o inválidos no deben generar progreso.
- Las reglas deben ser visibles y consistentes.

Ejemplo de etapas:
1. Semilla.
2. Brote.
3. Planta joven.
4. Planta madura.
5. Floración.

## Criterios de aceptación

- El temporizador funciona con precisión razonable.
- La sesión tiene un ID único.
- La sesión se guarda en Supabase.
- Los eventos se registran automáticamente.
- La planta solo crece conforme a las reglas establecidas.
- El usuario puede completar las tareas sin ayuda del desarrollador.

---

# 6.4. SECCIÓN 4: HERBARIO

## Objetivo

Mostrar las plantas desbloqueadas y las condiciones para obtener nuevas especies.

## A. Vista principal

Mostrar una colección de plantas en tarjetas.

Cada tarjeta contiene:
- Ilustración.
- Nombre.
- Categoría.
- Estado: desbloqueada o bloqueada.
- Fecha de desbloqueo, si existe.

## B. Detalle de planta

Al seleccionar una planta, mostrar:
- Nombre.
- Descripción.
- Etapas de crecimiento.
- Condición de desbloqueo.
- Objetivo o logro relacionado.

## C. Desbloqueo

Las plantas podrán desbloquearse mediante reglas simples y verificables, por ejemplo:
- Completar una tarea.
- Finalizar una sesión válida.
- Completar un objetivo.
- Alcanzar cierto número de minutos de enfoque.

## Criterios de aceptación

- Las plantas desbloqueadas deben persistir.
- Las plantas bloqueadas deben mostrar su condición.
- No se deben desbloquear recompensas duplicadas.
- La colección debe actualizarse al obtener una nueva planta.

---

# 6.5. SECCIÓN 5: MI EVOLUCIÓN

## Objetivo

Mostrar datos reales sobre las actividades y el desempeño del usuario.

## A. Indicadores

- Tareas completadas.
- Tareas pendientes.
- Objetivos completados.
- Sesiones válidas.
- Minutos de enfoque.
- Plantas desbloqueadas.

## B. Gráficas

1. Tareas completadas por día.
2. Minutos de enfoque por día.
3. Distribución de tareas por categoría.
4. Comparación entre tiempo estimado y tiempo real.
5. Evolución de sesiones completadas.

## C. Filtros

- Últimos 7 días.
- Últimos 30 días.
- Periodo personalizado.

## D. Cálculos

**Porcentaje de tareas completadas:**

Tareas completadas / Total de tareas × 100.

**Duración promedio de sesión:**

Tiempo real total de sesiones válidas / Número de sesiones válidas.

**Desviación temporal:**

Tiempo real - Tiempo programado.

**Tasa de finalización de sesiones:**

Sesiones finalizadas / Sesiones iniciadas × 100.

## Criterios de aceptación

- Los indicadores se calculan con datos reales.
- Los filtros actualizan los resultados.
- Las sesiones canceladas se distinguen de las completadas.
- No se deben mostrar datos de ejemplo como resultados reales.

---

# 7. CONFIGURACIÓN

## Objetivo

Permitir al usuario ajustar preferencias básicas.

## Opciones

- Nombre visible o alias.
- Preferencia de duración predeterminada.
- Sonido del temporizador.
- Animaciones de crecimiento.
- Tema claro.
- Aviso de privacidad y captura de datos.

## Criterios de aceptación

- Las preferencias deben persistir.
- Desactivar animaciones no debe afectar el funcionamiento.
- El usuario debe poder consultar qué datos se registran.

---

# 8. REQUERIMIENTOS NO FUNCIONALES

## 8.1. Rendimiento

- La navegación debe ser fluida.
- Las consultas deben ser eficientes.
- Las animaciones no deben bloquear controles.
- El temporizador debe calcular el tiempo a partir de timestamps.
- Los reportes deben cargar sin duplicar consultas innecesarias.

## 8.2. Seguridad

- No exponer claves privadas en el frontend.
- Utilizar variables de entorno.
- Configurar políticas Row Level Security en Supabase.
- Validar datos antes de almacenarlos.
- Restringir la lectura de datos a las sesiones autorizadas.

## 8.3. Accesibilidad

- Contraste suficiente.
- Texto legible.
- Etiquetas en formularios.
- Estados de foco visibles.
- Controles accesibles por teclado.
- No depender únicamente del color para comunicar estados.

## 8.4. Usabilidad

- Mensajes de error claros.
- Confirmación al eliminar.
- Estados vacíos con instrucciones.
- Botones con etiquetas comprensibles.
- Flujo experimental autónomo.

---

# 9. ARQUITECTURA TECNOLÓGICA

## 9.1. Tecnologías propuestas

| Tecnología | Uso |
|---|---|
| Google Stitch | Diseño inicial de pantallas |
| Google Antigravity | Desarrollo asistido |
| React | Interfaz |
| TypeScript | Tipado |
| Tailwind CSS | Estilos |
| Supabase | Base de datos y backend |
| PostgreSQL | Persistencia |
| GitHub | Control de versiones |
| Vercel | Despliegue |

## 9.2. Arquitectura

Frontend:
- React.
- TypeScript.
- Tailwind CSS.

Backend:
- Supabase.
- PostgreSQL.
- Supabase Auth opcional para el IUP.

Despliegue:
- Vercel.

Control de versiones:
- GitHub.

## 9.3. Entornos

- IUP integrado.
- Snippet experimental de cada integrante.
- PTP final.

Cada snippet deberá tener URL independiente y conectarse a las tablas experimentales correspondientes.

---

# 10. MODELO DE DATOS EN SUPABASE

## 10.1. Tabla: profiles

| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID | Identificador |
| display_name | TEXT | Alias visible |
| created_at | TIMESTAMPTZ | Fecha de creación |

## 10.2. Tabla: goals

| Campo | Tipo |
|---|---|
| id | UUID |
| user_id | UUID |
| title | TEXT |
| description | TEXT |
| category | TEXT |
| target_date | DATE |
| status | TEXT |
| created_at | TIMESTAMPTZ |
| updated_at | TIMESTAMPTZ |

## 10.3. Tabla: tasks

| Campo | Tipo |
|---|---|
| id | UUID |
| user_id | UUID |
| goal_id | UUID |
| title | TEXT |
| description | TEXT |
| category | TEXT |
| priority | TEXT |
| estimated_minutes | INTEGER |
| due_date | TIMESTAMPTZ |
| status | TEXT |
| completion_method | TEXT |
| created_at | TIMESTAMPTZ |
| completed_at | TIMESTAMPTZ |

## 10.4. Tabla: plants

| Campo | Tipo |
|---|---|
| id | UUID |
| user_id | UUID |
| species_id | TEXT |
| name | TEXT |
| growth_stage | INTEGER |
| growth_points | INTEGER |
| task_id | UUID |
| unlocked_at | TIMESTAMPTZ |
| created_at | TIMESTAMPTZ |

## 10.5. Tabla: plant_species

| Campo | Tipo |
|---|---|
| id | TEXT |
| name | TEXT |
| description | TEXT |
| unlock_rule | JSONB |
| max_growth_stage | INTEGER |

## 10.6. Tabla: study_sessions

| Campo | Tipo |
|---|---|
| id | UUID |
| user_id | UUID |
| task_id | UUID |
| snippet_version | TEXT |
| experiment_id | TEXT |
| planned_seconds | INTEGER |
| actual_seconds | INTEGER |
| status | TEXT |
| started_at | TIMESTAMPTZ |
| ended_at | TIMESTAMPTZ |
| task_completed | BOOLEAN |
| created_at | TIMESTAMPTZ |

## 10.7. Tabla: experiment_events

| Campo | Tipo |
|---|---|
| id | UUID |
| session_id | UUID |
| participant_code | TEXT |
| event_type | TEXT |
| timestamp | TIMESTAMPTZ |
| metadata | JSONB |
| snippet_version | TEXT |

## 10.8. Tabla: experiment_reports

| Campo | Tipo |
|---|---|
| id | UUID |
| session_id | UUID |
| participant_code | TEXT |
| snippet_version | TEXT |
| metrics | JSONB |
| generated_at | TIMESTAMPTZ |

---

# 11. DISEÑO EXPERIMENTAL DE PRODUCT PERFORMANCE

## 11.1. Principio

El experimento debe medir qué tan efectivamente el usuario puede completar tareas utilizando un fragmento de MIND GARDEN.

No se utilizarán como resultado principal:
- Interés.
- Aceptación.
- Intención de uso.
- Satisfacción.
- Opinión general.

La evidencia principal debe provenir del comportamiento y de resultados observables.

## 11.2. Snippets posibles

### Snippet A: Semillas de objetivos

Medir:
- Tiempo para crear y organizar tareas.
- Errores de captura.
- Porcentaje de tareas registradas correctamente.
- Tiempo para identificar una tarea prioritaria.

### Snippet B: Invernadero

Medir:
- Tiempo para configurar e iniciar una sesión.
- Errores operativos.
- Cumplimiento de pasos.
- Diferencia entre tiempo programado y real.
- Finalización de la sesión.

### Snippet C: Herbario

Medir:
- Tiempo para localizar una planta.
- Precisión al identificar condiciones de desbloqueo.
- Errores al consultar detalles.
- Tareas de navegación completadas.

### Snippet D: Mi jardín

Medir:
- Tiempo para identificar el siguiente pendiente.
- Precisión al interpretar indicadores.
- Número de acciones necesarias para iniciar una tarea.

## 11.3. Experimento recomendado

**Snippet: Invernadero**

### Pregunta de investigación

¿Puede un usuario configurar y ejecutar una sesión de enfoque correctamente, de manera autónoma y con pocos errores utilizando el Invernadero de MIND GARDEN?

### Hipótesis

Los usuarios podrán completar el flujo de configuración, ejecución y finalización de una sesión de enfoque con una alta proporción de tareas completadas correctamente y pocos errores operativos.

La hipótesis deberá evaluarse con los resultados reales. No se considerará validada antes de ejecutar el experimento.

### Variable independiente

Uso del snippet Invernadero de MIND GARDEN.

### Variables dependientes

- Tiempo de configuración.
- Número de errores.
- Porcentaje de tareas completadas.
- Tasa de finalización de sesión.
- Diferencia entre tiempo programado y tiempo real.

### Variables de control

- Misma versión del snippet.
- Mismas instrucciones.
- Mismas tareas.
- Mismo procedimiento.
- Dispositivo comparable cuando sea posible.
- Sin ayuda del desarrollador.

### Participantes

- Un compañero como primer participante.
- El profesor como segundo participante, cuando realice la prueba.
- Participantes adicionales si el curso lo permite.

El número real de participantes debe informarse en el reporte.

## 11.4. Tareas experimentales

El participante deberá:

1. Abrir la URL del snippet.
2. Leer las instrucciones.
3. Seleccionar la tarea indicada.
4. Configurar la duración solicitada.
5. Iniciar la sesión.
6. Pausar cuando la instrucción lo indique.
7. Reanudar la sesión.
8. Finalizar la sesión.
9. Indicar si completó la tarea.
10. Consultar el reporte de su sesión.

La sesión deberá durar al menos diez minutos. El flujo debe ser autónomo y no requerir asistencia del desarrollador.

## 11.5. Métricas

| Métrica | Cálculo |
|---|---|
| Tiempo de configuración | Segundos entre inicio de tarea e inicio del temporizador |
| Errores operativos | Número de acciones incorrectas registradas |
| Cumplimiento de tareas | Tareas completadas correctamente / tareas asignadas × 100 |
| Tasa de finalización | Sesiones finalizadas / sesiones iniciadas × 100 |
| Desviación temporal | Tiempo real - tiempo programado |
| Pasos correctos | Acciones correctas / acciones requeridas × 100 |

No se deben inventar umbrales de éxito después de conocer los resultados. Los criterios deberán definirse y registrarse antes de ejecutar el experimento.

---

# 12. INSTRUMENTACIÓN DEL SNIPPET

## 12.1. Identificación

Cada sesión debe tener:
- session_id único.
- participant_code seudónimo.
- experiment_id.
- snippet_version.
- started_at.
- ended_at.

No se recopilarán nombres completos, correos personales ni datos innecesarios.

## 12.2. Eventos

| Evento | Momento |
|---|---|
| experiment_opened | El participante abre el snippet |
| instructions_viewed | Consulta las instrucciones |
| task_selected | Selecciona una tarea |
| timer_configured | Configura duración |
| timer_started | Inicia temporizador |
| timer_paused | Pausa |
| timer_resumed | Reanuda |
| timer_finished | Finaliza temporizador |
| task_completion_recorded | Registra resultado |
| report_viewed | Consulta reporte |
| experiment_finished | Termina sesión |
| error_occurred | Ocurre un error |

Cada evento debe guardar:
- event_id.
- session_id.
- event_type.
- timestamp.
- metadata relevante.
- snippet_version.

## 12.3. Reglas de captura

- Registrar eventos automáticamente.
- Evitar duplicados.
- Guardar sesiones incompletas.
- Mantener la versión evaluada.
- No modificar retroactivamente datos de participantes.
- Calcular métricas desde eventos persistidos.

## 12.4. Aviso de privacidad

Antes de comenzar, mostrar:

“Esta aplicación registrará acciones relacionadas con la prueba, como tiempos, eventos del temporizador y tareas completadas. Los datos se utilizarán para evaluar el desempeño del producto. Se utilizará un código de participante y no se solicitarán datos personales innecesarios.”

El participante deberá poder iniciar después de leer el aviso.

---

# 13. REPORTES AUTOMÁTICOS

## 13.1. Reporte individual

Al finalizar la sesión, generar un reporte con:

- Código de participante.
- ID de sesión.
- Fecha.
- Versión evaluada.
- Tareas completadas.
- Tiempo de configuración.
- Tiempo programado.
- Tiempo real.
- Errores.
- Tasa de finalización.
- Incidencias o datos incompletos.

## 13.2. Reporte comparativo

Mostrar:
- Resultados de cada participante.
- Comparación de tiempos.
- Comparación de errores.
- Comparación de tareas completadas.
- Diferencias entre versiones, si existen.
- Número de sesiones válidas.
- Sesiones incompletas excluidas y motivo.

## 13.3. Reglas

- Los reportes deben calcularse con datos reales de Supabase.
- No usar datos generados por IA como resultados experimentales.
- No ocultar resultados desfavorables.
- No reemplazar datos faltantes por promedios inventados.
- Actualizar el comparativo al llegar una nueva sesión válida.
- Mostrar claramente el tamaño de muestra.

---

# 14. DESPLIEGUE Y CONTROL DE VERSIONES

## 14.1. IUP

- Repositorio GitHub del producto integrado.
- Despliegue público en Vercel.
- Secciones conectadas.
- Base de datos Supabase.

## 14.2. Snippets individuales

Cada integrante deberá:
- Aislar su snippet.
- Crear repositorio independiente.
- Crear proyecto independiente en Vercel.
- Conectar Supabase.
- Implementar instrucciones.
- Instrumentar eventos.
- Publicar la versión registrada.

## 14.3. Versionamiento

Ejemplo:

- `v1.0.0`: versión experimental registrada.
- `v1.0.1`: corrección técnica documentada.
- `v1.1.0`: mejora posterior al experimento.

La versión evaluada deberá permanecer disponible y no alterarse durante la prueba.

---

# 15. EVOLUCIÓN DEL IUP A PTP

## 15.1. Análisis individual

Cada integrante deberá revisar:

- Resultados reales.
- Tareas completadas.
- Errores.
- Tiempos.
- Sesiones incompletas.
- Problemas observados.

## 15.2. Clasificación de aprendizajes

**Mantener:** elementos que funcionaron adecuadamente.

**Modificar:** elementos que generaron errores, lentitud o dificultades.

**Eliminar:** elementos innecesarios que dificultaron completar tareas.

## 15.3. Integración del PTP

El equipo deberá integrar los aprendizajes en una nueva versión común.

La nueva versión deberá:
- Incorporar cambios justificados.
- Conservar funciones útiles.
- Corregir problemas identificados.
- Documentar cambios en GitHub.
- Mantener disponibles el IUP y los snippets originales.

---

# 16. CRITERIOS DE ACEPTACIÓN DEL PRODUCTO

El IUP estará listo para la entrega cuando:

1. Las cinco secciones funcionen.
2. El usuario pueda crear objetivos y tareas.
3. Las tareas se puedan completar y editar.
4. El temporizador funcione correctamente.
5. Las sesiones se guarden en Supabase.
6. El jardín refleje progreso real.
7. El herbario muestre plantas desbloqueadas.
8. Las estadísticas se calculen con datos reales.
9. La aplicación sea responsive.
10. Los botones realicen las acciones indicadas.
11. El snippet pueda utilizarse sin asistencia.
12. La versión experimental esté identificada.
13. Los eventos se capturen automáticamente.
14. Se generen reportes individuales y comparativos.
15. La privacidad de los participantes esté informada.

---

# 17. ENTREGABLES

## 17.1. Entregables del equipo

- PRD de MIND GARDEN.
- Aplicación IUP funcional.
- URL pública del IUP.
- Repositorio GitHub.
- Integración de secciones.
- Documentación técnica básica.

## 17.2. Entregables individuales

- Documento de diseño experimental.
- URL del snippet independiente.
- Repositorio individual.
- Proyecto Supabase instrumentado.
- Captura automática de datos.
- Reporte individual.
- Reporte comparativo.
- Análisis de resultados.
- Aprendizajes y decisiones.

## 17.3. Entrega final

- PTP integrado.
- URL pública.
- Historial de cambios.
- Evidencia de validación.
- IUP y snippets originales conservados.

---

# 18. ROADMAP PROPUESTO

## Fase 1: Diseño

- Definir identidad visual.
- Diseñar las cinco secciones.
- Crear componentes reutilizables.
- Revisar navegación.

## Fase 2: Desarrollo IUP

- Crear frontend.
- Implementar tareas y objetivos.
- Implementar jardín.
- Implementar temporizador.
- Implementar herbario.
- Implementar estadísticas.
- Conectar Supabase.

## Fase 3: Integración

- Unificar secciones.
- Revisar flujos.
- Corregir errores.
- Desplegar IUP.

## Fase 4: Experimentos individuales

- Seleccionar snippets.
- Diseñar experimentos.
- Registrar documentos y URLs.
- Instrumentar eventos.
- Desplegar snippets.
- Ejecutar pruebas.

## Fase 5: PTP

- Analizar datos.
- Identificar aprendizajes.
- Priorizar mejoras.
- Integrar nueva versión.
- Desplegar PTP.

---

# 19. CONSIDERACIONES FINALES

MIND GARDEN es un producto de productividad personal que utiliza un jardín virtual como representación visual del progreso.

Su primera versión será un Initial Untested Product (IUP), diseñado para comprobar el funcionamiento de sus herramientas principales.

Cada integrante seleccionará un fragmento diferente y realizará un experimento de Product Performance con participantes reales. Los resultados deberán obtenerse mediante datos registrados automáticamente y almacenados en Supabase.

La evolución a Partially Tested Product (PTP) se realizará a partir de evidencia real, documentando qué se mantiene, qué se modifica y qué se elimina.

**MIND GARDEN: Cultiva tus objetivos, una acción a la vez.**
