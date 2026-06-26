# Drop Shipping Platform Setup

## דרישות מערכת

- Node.js 18+
- PostgreSQL 13+
- Redis 7+
- Docker (אופציונלי)

## התקנה

### 1. אם אתה משתמש ב-Docker (מומלץ):

```bash
# התקן Docker מ: https://www.docker.com/products/docker-desktop

# הרץ את כל השירותים
docker-compose up -d

# בדוק שהשירותים רצים
docker-compose ps
```

### 2. אם אתה משתמש בהתקנה מקומית:

#### התקן PostgreSQL:

**ב-Windows:**
- הורד מ: https://www.postgresql.org/download/windows/
- בצע את ההתקנה עם המאפיינים המוגדרים כברירת מחדל

**ב-Mac:**
```bash
brew install postgresql
brew services start postgresql
```

**ב-Linux:**
```bash
sudo apt-get install postgresql postgresql-contrib
sudo service postgresql start
```

#### יצור מסד נתונים:

```bash
psql -U postgres

CREATE DATABASE dropship_platform;
CREATE USER dropship WITH PASSWORD 'dropship_password';
ALTER ROLE dropship SET client_encoding TO 'utf8';
ALTER ROLE dropship SET default_transaction_isolation TO 'read committed';
ALTER ROLE dropship SET default_transaction_deferrable TO on;
GRANT ALL PRIVILEGES ON DATABASE dropship_platform TO dropship;
\q
```

#### התקן Redis:

**ב-Windows:**
- הורד מ: https://github.com/microsoftarchive/redis/releases

**ב-Mac:**
```bash
brew install redis
brew services start redis
```

**ב-Linux:**
```bash
sudo apt-get install redis-server
sudo service redis-server start
```

## הפעלת האפליקציה

### Backend:

```bash
cd backend
npm install
npm run dev
# השרת יפתח על: http://localhost:5000
```

### Frontend:

בטרמינל חדש:

```bash
cd frontend
npm install
npm run dev
# האתר יפתח על: http://localhost:3000
```

## בדיקה אם הכל עובד

### 1. בדוק את ה-Backend:

```bash
curl http://localhost:5000/api/v1/health
```

תוכל לראות: `{"status":"OK"}`

### 2. פתח את ה-Frontend:

פתח דפדפן והגש ל: http://localhost:3000

### 3. הרשם וקח חשבון

- לחץ על "הרשמה"
- מלא את הפרטים שלך
- התחבר עם חשבונך החדש

## משתני סביבה

עדכן את ה-.env.local עם הערכים שלך:

```bash
# Backend
DB_USER=dropship
DB_PASSWORD=dropship_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=dropship_platform
JWT_SECRET=your_secret_key

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## פתרון בעיות

### בעיה: "Connection refused" מה-Frontend ל-Backend

**פתרון:**
```bash
# וודא שה-Backend רץ
lsof -i :5000

# אם לא רץ, הפעל אותו:
cd backend && npm run dev
```

### בעיה: "Database connection error"

**פתרון:**
```bash
# בדוק שפוסטגרס רץ
psql -U postgres -d dropship_platform

# וודא שהטבלאות קיימות
\dt
```

### בעיה: "Port already in use"

**פתרון:**
```bash
# עבור port 3000 (Frontend):
lsof -i :3000
kill -9 <PID>

# עבור port 5000 (Backend):
lsof -i :5000
kill -9 <PID>
```

## הפעלה בייצור

```bash
# Build Frontend
cd frontend
npm run build
npm run start

# Build Backend
cd backend
npm run build
npm run start
```

## עזרה נוספת

לשאלות, בקר בתיעוד המלא:
- [Architecture Guide](./docs/architecture_HE.md)
- [API Documentation](./docs/api_HE.md)
