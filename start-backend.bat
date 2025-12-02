@echo off
echo 🚀 Yemekci Backend Baslat\iliyor...
echo.

cd backend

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
echo ✅ Backend hazir!
echo 📍 API: http://localhost:3000
echo 📚 Docs: http://localhost:3000/api/v1/docs
echo.

call npm run start:dev
