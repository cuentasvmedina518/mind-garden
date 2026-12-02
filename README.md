# MIND GARDEN — Cultiva tus objetivos, una acción a la vez

Aplicación web gamificada de productividad personal (IUP `v1.0.0`), diseñada bajo [PRD_MIND_GARDEN.md](./PRD_MIND_GARDEN.md) y conectada a **Supabase** y **Vercel**.

## Secciones principales
1. **Mi jardín** (`#/jardin`): Dashboard visual con indicadores reales, jardín ilustrado interactivo, próxima acción y accesos rápidos.
2. **Semillas de objetivos** (`#/semillas`): Gestión de objetivos por categoría y tareas por prioridad, tiempo estimado y vencimiento.
3. **Invernadero** (`#/invernadero`): Temporizador basado en `timestamps` reales, reglas de crecimiento de plantas, aviso de privacidad e instrumentación experimental.
4. **Herbario** (`#/herbario`): Catálogo y carrusel de especies con condiciones verificables de desbloqueo y 5 etapas de crecimiento.
5. **Mi evolución** (`#/evolucion`): Estadísticas reales, 5 gráficas calculadas sobre sesiones/tareas reales y reporte comparativo experimental.

## Esquema de Base de Datos (Supabase)
Las migraciones se encuentran en [`supabase/migrations/0001_mind_garden_schema.sql`](./supabase/migrations/0001_mind_garden_schema.sql) con políticas Row Level Security (RLS) habilitadas en todas las tablas.

## Desarrollo local
Puedes abrir `index.html` directamente en el navegador o servir la carpeta con:
```bash
python3 -m http.server 8173
```
Si modificas archivos en `js/`, regenera `js/bundle.js` con:
```bash
python3 scripts/build_bundle.py
```
