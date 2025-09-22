# OnePass - Sistema de Invitaciones QR

Un sistema completo para generar y validar invitaciones QR de un solo uso, desarrollado con Java Spring Boot, Angular 20, y Supabase PostgreSQL.

## 🚀 Características

- **Generación de invitaciones QR**: Crea invitaciones únicas para eventos
- **Validación en tiempo real**: Escanea y valida códigos QR en la entrada
- **Gestión de eventos**: Administra eventos, invitaciones y accesos
- **Autenticación JWT**: Sistema seguro de autenticación
- **Interfaz moderna**: UI responsive con Tailwind CSS
- **Base de datos PostgreSQL**: Almacenamiento seguro en Supabase

## 🏗️ Arquitectura

### Backend (Spring Boot)
- **Java 21** con Spring Boot 3.x
- **Spring Security** para autenticación JWT
- **Spring Data JPA** para persistencia
- **Flyway** para migraciones de base de datos
- **ZXing** para generación de códigos QR
- **PostgreSQL** como base de datos

### Frontend (Angular 20)
- **Angular 20** con componentes standalone
- **Tailwind CSS** para estilos
- **@zxing/ngx-scanner** para lectura de QR
- **Angular Router** para navegación
- **HTTP Client** para comunicación con API

### Base de Datos (Supabase)
- **PostgreSQL** gestionado
- **Migraciones automáticas** con Flyway
- **Índices optimizados** para consultas rápidas

## 📋 Requisitos Previos

- **Java 21** (JDK)
- **Maven 3.9+**
- **Node.js 20+** y npm
- **Angular CLI 20**
- **Git**
- **Cuenta de Supabase**

## 🚀 Instalación Rápida

### 1. Clonar el repositorio
```bash
git clone https://github.com/titicuevas/Onepass.git
cd Onepass
```

### 2. Configurar la base de datos
```bash
# Ejecutar en Supabase SQL Editor:
scripts/create-tables-supabase.sql
```

### 3. Configurar variables de entorno
```bash
# Backend
cd onepass-backend
# Crear archivo .env con tus credenciales de Supabase
```

### 4. Instalar dependencias
```bash
# Backend
cd onepass-backend
mvn clean install

# Frontend
cd onepass-frontend
npm install
```

### 5. Ejecutar la aplicación
```bash
# Terminal 1 - Backend
cd onepass-backend
mvn spring-boot:run

# Terminal 2 - Frontend
cd onepass-frontend
ng serve
```

## 🌐 URLs de Acceso

- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:8080
- **Swagger UI**: http://localhost:8080/swagger-ui.html

## 🔐 Credenciales por Defecto

- **Admin**: admin@onepass.com / admin123
- **Validador**: validator@onepass.com / validator123

## 📁 Estructura del Proyecto

```
onepass/
├── onepass-backend/          # Spring Boot Backend
│   ├── src/main/java/       # Código fuente Java
│   ├── src/main/resources/  # Configuración y migraciones
│   └── pom.xml             # Dependencias Maven
├── onepass-frontend/        # Angular Frontend
│   ├── src/app/            # Componentes Angular
│   ├── src/assets/         # Recursos estáticos
│   └── package.json        # Dependencias npm
├── scripts/                # Scripts de base de datos
└── README.md              # Este archivo
```

## 🛠️ Desarrollo

### Backend
```bash
cd onepass-backend
mvn spring-boot:run
```

### Frontend
```bash
cd onepass-frontend
ng serve
```

### Base de Datos
```bash
# Ver migraciones
cd onepass-backend
mvn flyway:info

# Aplicar migraciones
mvn flyway:migrate
```

## 🚀 Despliegue

### Railway
```bash
# Configurar Railway CLI
railway login
railway link

# Desplegar
railway up
```

### Docker
```bash
# Construir y ejecutar
docker-compose up --build
```

## 📚 Documentación

- [Scripts de Base de Datos](scripts/README.md)

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver [LICENSE](LICENSE) para más detalles.

## 📞 Soporte

Para soporte técnico o preguntas:
- Email: support@onepass.com
- Issues: [GitHub Issues](https://github.com/titicuevas/Onepass/issues)

---

**OnePass** - Sistema de invitaciones QR de un solo uso