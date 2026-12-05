# Portal Sila y Liam — Backend

Backend inicial con Spring Boot, PostgreSQL y API REST.

## Requisitos

- Java 21+
- Maven 3.9+
- PostgreSQL 15+

## Base de datos local

```sql
CREATE DATABASE portal_sila;
```

Si las credenciales locales son diferentes, usa variables de entorno:

```powershell
$env:DATABASE_URL = "jdbc:postgresql://localhost:5432/portal_sila"
$env:DATABASE_USERNAME = "postgres"
$env:DATABASE_PASSWORD = "tu_password"
```

## Ejecutar

Desde la carpeta `backend`:

```powershell
mvn spring-boot:run
```

API inicial:

```text
GET http://localhost:8080/api/cars
GET http://localhost:8080/api/cars/{slug}
GET http://localhost:8080/api/cars?city=Malabo&sort=lowest
```

El siguiente paso será añadir migraciones Flyway, datos iniciales, autenticación Supabase y conectar React con estos endpoints.
