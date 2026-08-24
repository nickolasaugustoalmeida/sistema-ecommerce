@echo off
setlocal

cd /d "%~dp0"

if not defined DB_URL set "DB_URL=jdbc:oracle:thin:@oracle.fiap.com.br:1521:ORCL"
if not defined CORS_ALLOWED_ORIGIN set "CORS_ALLOWED_ORIGIN=http://localhost:5173"
set "APP_JAR=target\ecommerce-backend-0.0.1-SNAPSHOT.jar"

if not defined DB_USERNAME set /p DB_USERNAME=Digite seu usuario Oracle FIAP, exemplo RM123456: 
if not defined DB_PASSWORD set /p DB_PASSWORD=Digite sua senha Oracle FIAP: 

echo.
echo Iniciando backend ecommerce com Oracle FIAP...
echo DB_URL=%DB_URL%
echo DB_USERNAME=%DB_USERNAME%
echo.

where java >nul 2>nul
if errorlevel 1 (
    echo ERRO: Java nao encontrado no PATH.
    echo Instale/configure o Java e tente novamente.
    pause
    exit /b 1
)

where mvn >nul 2>nul
if errorlevel 1 (
    echo ERRO: Maven nao encontrado no PATH.
    echo Instale/configure o Maven e tente novamente.
    pause
    exit /b 1
)

set "PORT_PID="
for /f "tokens=5" %%A in ('netstat -ano ^| findstr ":8080" ^| findstr "LISTENING"') do set "PORT_PID=%%A"
if defined PORT_PID (
    echo ERRO: A porta 8080 ja esta em uso pelo processo PID %PORT_PID%.
    echo Feche o backend antigo ou rode: taskkill /PID %PORT_PID% /F
    pause
    exit /b 1
)

echo Gerando o arquivo .jar do backend...
call mvn -DskipTests package
if errorlevel 1 (
    echo.
    echo ERRO: Falha ao compilar o backend.
    pause
    exit /b 1
)

if not exist "%APP_JAR%" (
    echo.
    echo ERRO: O arquivo %APP_JAR% nao foi gerado.
    pause
    exit /b 1
)

echo.
echo Backend subindo em http://localhost:8080/api
echo Para encerrar, pressione Ctrl+C nesta janela.
echo.

java -jar "%APP_JAR%"

echo.
echo Backend finalizado.
pause
