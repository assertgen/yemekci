#!/bin/bash

echo "🚀 Yemekçi Frontend Başlatılıyor..."
echo ""

cd frontend

# Node modüllerini kontrol et
if [ ! -d "node_modules" ]; then
    echo "📦 Node modülleri yükleniyor..."
    npm install
fi

# .env dosyasını kontrol et
if [ ! -f ".env" ]; then
    echo "⚙️  .env dosyası oluşturuluyor..."
    cp .env.example .env
fi

echo ""
echo "✅ Frontend hazır!"
echo "📍 Web: http://localhost:5173"
echo ""

npm run dev
