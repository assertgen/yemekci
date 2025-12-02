@echo off
echo 🚀 Yemekci Frontend Baslatiliyor...
echo.

cd frontend

REM Node modullerini kontrol et
if not exist "node_modules\" (
    echo 📦 Node modulleri yukleniyor...
    call npm install
)

REM .env dosyasini kontrol et
if not exist ".env" (
    echo ⚙️  .env dosyasi olusturuluyor...
    copy .env.example .env
)

echo.
echo ✅ Frontend hazir!
echo 📍 Web: http://localhost:5173
echo.

call npm run dev
