# Nielsen RDF - Retail Data Framework Demo

Frontend demo para Nielsen Retail Data Framework construido con React y TypeScript.

## 🎨 Paleta de Colores

La paleta de colores corporativa de Nielsen está definida en:
- `src/theme/colors.ts` - Constantes TypeScript
- `src/theme/colors.css` - Variables CSS

## 🚀 Inicio Rápido

### Instalación

```bash
npm install
```

### Desarrollo

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## 📁 Estructura del Proyecto

```
src/
├── components/       # Componentes React
│   ├── Login/       # Componente de Login
│   ├── Header/      # Header con navegación
│   ├── Sidebar/     # Sidebar con períodos fiscales
│   ├── Reports/     # Pantalla de Reports
│   └── Layout/      # Layout principal
├── data/            # Datos hardcodeados
│   └── mockData.ts  # Reportes y períodos fiscales
├── theme/           # Configuración de tema y colores
│   ├── colors.ts    # Paleta de colores (TypeScript)
│   └── colors.css   # Variables CSS
├── contexts/        # Contextos React
│   └── SearchContext.tsx
├── App.tsx          # Componente principal
├── main.tsx         # Punto de entrada
└── index.css        # Estilos globales
public/
└── images/          # Imágenes de reportes (agregar aquí)
```

## 📊 Tipos de Reportes

La aplicación incluye 4 tipos de reportes:

1. **Cobertura de Productos** - Análisis de cobertura de productos por canal y territorio
2. **Mix de Enfriadores** - Distribución de enfriadores por tipo y ubicación
3. **SOCI (Share of Cold Inventory)** - Análisis de participación en inventario frío
4. **SOVI (Share of Visual Inventory)** - Análisis de participación en inventario visual

## 🖼️ Agregar Imágenes de Reportes

Para reemplazar los placeholders con imágenes reales:

1. Coloca las imágenes en la carpeta `public/images/`:
   - `cobertura-productos.png` - Icono de cajas con lupa
   - `mix-enfriadores.png` - Refrigerador negro con "COLD DRINKS"
   - `soci.png` - Mostrador con refrigerador integrado
   - `sovi.png` - Tienda de cosméticos/retail

2. Actualiza las rutas en `src/data/mockData.ts` cambiando las URLs de placeholder por `/images/nombre-imagen.png`

## 🔮 Próximos Pasos

- Backend con Python y FastAPI
- Integración de datos reales
- Más componentes y funcionalidades
