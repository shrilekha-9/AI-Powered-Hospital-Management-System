@echo off
echo Starting Hospital Management System Backend...
echo ----------------------------------------------

set DB_URL=jdbc:postgresql://localhost:5432/hospital_db
set DB_USERNAME=postgres
set DB_PASSWORD=shri26lekha
set JWT_SECRET_KEY=7adaa9889901306ef2f3046f21976cbabd77f6741458cfe46b29d3b620182bda

.\mvnw.cmd spring-boot:run
pause
