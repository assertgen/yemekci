# 🚀 Yemekçi - Hızlı Başlangıç Kılavuzu

## Gereksinimler

1. ✅ **Node.js 18+** - [İndir](https://nodejs.org/)
2. ✅ **PostgreSQL 15+** - [İndir](https://www.postgresql.org/download/)
3. ⚠️ **Redis** (opsiyonel) - [İndir](https://redis.io/download/)

## Kurulum Adımları

### 1. Node.js Kurulumu Kontrolü

Terminalde çalıştırın:
```bash
node --version
npm --version
```

Eğer görünmüyorsa, Node.js'i kurun: https://nodejs.org/

### 2. PostgreSQL Veritabanı Oluşturma

PostgreSQL kurulumu sonrası:

**Windows (pgAdmin veya cmd):**
```sql
CREATE DATABASE yemekci;
CREATE USER yemekci_user WITH PASSWORD 'yemekci_pass_2024';
GRANT ALL PRIVILEGES ON DATABASE yemekci TO yemekci_user;
```

**Mac/Linux (Terminal):**
```bash
psql -U postgres
# Yukarıdaki SQL komutlarını çalıştırın
```

### 3. Projeyi Başlatma

## Seçenek A: Otomatik Başlatma (Önerilen)

### Windows Kullanıcıları:

1. **Backend'i başlat:**
   - `start-backend.bat` dosyasına çift tıklayın
   - VEYA Terminal'de: `start-backend.bat`

2. **Yeni bir Terminal açın ve Frontend'i başlat:**
   - `start-frontend.bat` dosyasına çift tıklayın
   - VEYA Terminal'de: `start-frontend.bat`

### Mac/Linux Kullanıcıları:

1. **Backend'i başlat:**
   ```bash
   chmod +x start-backend.sh
   ./start-backend.sh
   ```

2. **Yeni bir Terminal açın ve Frontend'i başlat:**
   ```bash
   chmod +x start-frontend.sh
   ./start-frontend.sh
   ```

## Seçenek B: Manuel Başlatma

### Backend:
```bash
cd backend
npm install
cp .env.example .env
npm run start:dev
```

### Frontend (Yeni terminal):
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## ✅ Başarılı Kurulum Kontrolü

Tarayıcınızda açın:

- 🌐 **Frontend:** http://localhost:5173
- 🔌 **Backend API:** http://localhost:3000
- 📚 **API Dokümantasyonu:** http://localhost:3000/api/v1/docs

## ⚠️ Sorun Giderme

### "Cannot connect to database" hatası:
- PostgreSQL'in çalıştığından emin olun
- `backend/.env` dosyasındaki veritabanı bilgilerini kontrol edin

### "Port already in use" hatası:
- **Backend (3000):** Başka bir uygulama 3000 portunu kullanıyor
- **Frontend (5173):** Başka bir uygulama 5173 portunu kullanıyor
- Bu uygulamaları kapatın veya `.env` dosyalarından portları değiştirin

### "npm: command not found" hatası:
- Node.js'i kurun: https://nodejs.org/
- Bilgisayarı yeniden başlatın

### Node modülleri hatası:
```bash
# Backend için
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend için
cd frontend
rm -rf node_modules package-lock.json
npm install
```

## 📦 Docker ile Başlatma (Gelişmiş)

Eğer Docker kuruluysa:

```bash
docker-compose up -d
```

Tüm servisler otomatik başlar:
- PostgreSQL
- Redis
- Backend
- Frontend

## 🎯 Sonraki Adımlar

1. ✅ http://localhost:5173 adresini açın
2. ✅ "Kayıt Ol" butonuna tıklayın
3. ✅ Hesap oluşturun
4. ✅ Menüyü inceleyin
5. ✅ Sipariş verin!

## 💡 Yararlı Komutlar

```bash
# Backend testleri çalıştır
cd backend && npm test

# Frontend build al
cd frontend && npm run build

# Linting
cd backend && npm run lint
cd frontend && npm run lint
```

## 📞 Yardım

Sorun yaşıyorsanız:
1. Terminalde görünen hata mesajını okuyun
2. `BASLANGIC.md` dosyasındaki sorun giderme bölümüne bakın
3. Port çakışmalarını kontrol edin
4. Node.js ve PostgreSQL'in doğru kurulduğundan emin olun
