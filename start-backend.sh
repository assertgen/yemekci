#!/bin/bash

echo "🚀 Yemekçi Backend Başlatılıyor..."
echo ""

cd backend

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
echo "✅ Backend hazır!"
echo "📍 API: http://localhost:3000"
echo "📚 Docs: http://localhost:3000/api/v1/docs"
echo ""

npm run start:dev
