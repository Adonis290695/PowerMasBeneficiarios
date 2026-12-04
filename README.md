# Sistema de Gestión de Beneficiarios

Aplicación web para registrar, consultar, actualizar, eliminar y filtrar beneficiarios, desarrollada con React, TypeScript, ASP.NET Core y SQL Server.

## Tecnologías

**Frontend**
- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Axios
- TanStack Query

**Backend**
- ASP.NET Core 8
- C#
- Dapper
- Microsoft.Data.SqlClient
- Swagger

**Base de datos**
- Microsoft SQL Server
- Stored Procedures

## Estructura del proyecto

```text
PowerMasBeneficiarios/
├── database/
│   ├── 01_CreateDatabase.sql
│   ├── 02_CreateTables.sql
│   ├── 03_InsertDocuments.sql
│   └── 04_StoredProcedures.sql
├── backend/
│   └── GestionBeneficiarios.Api/
├── frontend/
└── README.md
```

## Requisitos

- Git
- Node.js y npm
- .NET SDK 8
- Microsoft SQL Server
- SQL Server Management Studio (SSMS)

## Instalación

### 1. Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
cd PowerMasBeneficiarios
```

### 2. Configurar SQL Server

Abrir SQL Server Management Studio y conectarse a una instancia de SQL Server.

Ejecutar los siguientes scripts de la carpeta `database`, respetando el orden:

1. `01_CreateDatabase.sql`
2. `02_CreateTables.sql`
3. `03_InsertDocuments.sql`
4. `04_StoredProcedures.sql`

La base de datos creada es `PowerMasBeneficiarios`.

### 3. Configurar y ejecutar el backend

Ingresar a:

```bash
cd backend/GestionBeneficiarios.Api
```

Restaurar dependencias:

```bash
dotnet restore
```

Configurar la conexión a SQL Server mediante User Secrets:

```bash
dotnet user-secrets init
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Server=TU_SERVIDOR;Database=PowerMasBeneficiarios;Trusted_Connection=True;TrustServerCertificate=True;"
```

Reemplazar `TU_SERVIDOR` por el nombre de la instancia SQL Server local.

Ejecutar el backend:

```bash
dotnet run
```

API local:

`http://localhost:5276`

Documentación Swagger:

`http://localhost:5276/swagger`

### 4. Configurar y ejecutar el frontend

Abrir una segunda terminal desde la raíz del proyecto:

```bash
cd frontend
```

Instalar dependencias:

```bash
npm install
```

Ejecutar:

```bash
npm run dev
```

Abrir la dirección local que muestra Vite en la terminal.

### 5. Compilar el frontend

Para verificar la compilación de producción:

```bash
npm run build
```

## Funcionalidades

- Registro de beneficiarios.
- Consulta de beneficiarios.
- Actualización de información.
- Eliminación de beneficiarios.
- Búsqueda por datos del beneficiario.
- Filtros por país y sexo.
- Visualización del detalle del beneficiario.
- Actualización del listado.
- Resumen estadístico.

## Autor

Proyecto desarrollado con React, TypeScript, ASP.NET Core y Microsoft SQL Server.