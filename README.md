#  Agenda de Materias UTCH

**Programa informático que demuestra la organización de carpetas y archivos según la estructura establecida por el framework React + Vite.**

## Framework utilizado
- **React 18** + **Vite**
- Estructura organizada por **responsabilidades** (componentes, páginas, hooks, servicios, estilos)

## Estructura de carpetas

```
agenda-materias/
├── public/                 # Archivos estáticos (favicon, etc.)
├── src/
│   ├── assets/             # Imágenes e íconos
│   ├── components/         # Componentes reutilizables
│   │   ├── Header.jsx
│   │   ├── MateriaCard.jsx
│   │   └── ExamenCard.jsx
│   ├── pages/              # Pantallas completas de la app
│   │   ├── MateriasPage.jsx
│   │   └── ExamenesPage.jsx
│   ├── hooks/              # Lógica de estado personalizada
│   │   ├── useMaterias.js
│   │   └── useExamenes.js
│   ├── services/           # Servicios y helpers
│   │   ├── storageService.js
│   │   └── formatDate.js
│   ├── styles/             # Estilos organizados
│   │   ├── global.css
│   │   └── layout.css
│   ├── App.jsx             # Componente raíz
│   └── main.jsx            # Punto de entrada
├── package.json
├── vite.config.js
└── README.md
```


## Funcionalidades
- Agregar/eliminar materias (nombre, docente, horario, aula)
- Agregar/eliminar exámenes (materia, fecha, aula, nota)
- **Persistencia** con localStorage (datos sobreviven recargas)
- Diseño **mobile-first** responsive
- Navegación entre pestañas (Materias/Exámenes)


##  Instalación local

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`


**Link de despliegue:** [Link] (https://jolly-scone-3b7f5c.netlify.app/)

## Tecnologías
```
React 18 | Vite 5 | JavaScript ES6+ | CSS3 | localStorage API
```

---

```
** Equipo:** Dania Marquez, José Hernández, Alejandro García 
** Entrega:** 15 Febrero 2026  
** UTCH - Organización de Carpetas Framework**
```