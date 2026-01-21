# 🎯 מערכת ניהול Kanban ארגונית

מערכת ניהול משימות מתקדמת עם היררכיה ארגונית, בעברית מלאה עם תמיכה ב-RTL.

## ✨ תכונות עיקריות

### 🔐 **אבטחה ומשתמשים**
- ✅ התחברות עם שם משתמש וסיסמא
- ✅ JWT authentication מאובטח
- ✅ 3 רמות הרשאות: מנהל ראשי, מנהל מחלקה, עובד
- ✅ ניהול משתמשים מלא

### 🏢 **מבנה ארגוני**
- ✅ ארגונים ומחלקות
- ✅ הקצאת משתמשים למחלקות
- ✅ הרשאות מבוססות תפקיד (RBAC)

### 📊 **לוחות Kanban**
- ✅ לוחות מרובים לכל מחלקה
- ✅ עמודות מותאמות אישית
- ✅ כרטיסי משימות מפורטים
- ✅ הקצאת משימות לעובדים
- ✅ תאריכי יעד ועדיפויות

### 🔔 **התראות בזמן אמת**
- ✅ Socket.io לעדכונים מיידיים
- ✅ התראות על משימות חדשות
- ✅ עדכונים על שינויים

### 🎨 **עיצוב**
- ✅ ממשק מודרני ונקי
- ✅ תמיכה מלאה בעברית ו-RTL
- ✅ רספונסיבי (נייד, טאבלט, דסקטופ)
- ✅ shadcn/ui components

## 🛠️ טכנולוגיות

### Backend
- **Node.js** + **Express** + **TypeScript**
- **PostgreSQL/SQLite** + **Prisma ORM**
- **JWT** + **bcrypt** (אבטחה)
- **Socket.io** (זמן אמת)

### Frontend
- **React 18** + **TypeScript**
- **Vite** (build tool מהיר)
- **Tailwind CSS** + **shadcn/ui**
- **React Query** (ניהול state)
- **Zustand** (auth state)
- **Axios** (HTTP client)

## 🌐 פריסה לשרת חינמי (גישה מכל מקום!)

**רוצה שכל הצוות יוכל לגשת למערכת מכל מחשב?**

📖 **ראה את המדריך המלא:** [DEPLOYMENT.md](DEPLOYMENT.md)

אנחנו ממליצים על **Render.com** - שירות חינמי שיאפשר לך:
- ✅ גישה מכל מקום דרך URL (למשל: `https://uzoshop-kanban.onrender.com`)
- ✅ PostgreSQL חינמי
- ✅ HTTPS מאובטח
- ✅ אפס עלות!

המדריך מסביר צעד אחר צעד איך לפרוס את המערכת ב-5 דקות. 🚀

---

## 📦 התקנה והרצה מקומית (במחשב שלך)

### דרישות מקדימות
- **Node.js 18+** (הורד מ-https://nodejs.org)
- **npm** (מגיע עם Node.js)

### שלב 1: התקנת Backend

```bash
# נווט לתיקיית Backend
cd backend

# התקן חבילות
npm install

# צור את ה-Database
npx prisma generate
npx prisma migrate dev --name init

# אכלס נתוני דוגמה (ארגון, משתמשים, לוחות)
npm run seed

# הפעל את השרת
npm run dev
```

השרת ירוץ ב-**http://localhost:5000**

### שלב 2: התקנת Frontend

פתח טרמינל **חדש** (השאר את Backend רץ):

```bash
# נווט לתיקיית Frontend
cd frontend

# התקן חבילות
npm install

# הפעל את האפליקציה
npm run dev
```

הממשק ירוץ ב-**http://localhost:5173**

## 🎉 זהו! המערכת רצה!

פתח דפדפן וגש ל-**http://localhost:5173**

---

## 🔑 חשבונות לדוגמה

לאחר הרצת `npm run seed` בתיקיית Backend, נוצרים המשתמשים הבאים:

### 👑 **מנהל ראשי**
- **Email:** `admin@uzoshop.com`
- **Password:** `admin123`
- **הרשאות:** שליטה מלאה על כל המערכת

### 👨‍💼 **מנהל שיווק**
- **Email:** `marketing@uzoshop.com`
- **Password:** `manager123`
- **הרשאות:** ניהול מחלקת השיווק

### 👨‍💼 **מנהל שירות לקוחות**
- **Email:** `cs@uzoshop.com`
- **Password:** `manager123`
- **הרשאות:** ניהול מחלקת שירות הלקוחות

### 👤 **עובדים**
- **Email:** `noa@uzoshop.com` / **Password:** `employee123` (שיווק)
- **Email:** `yossi@uzoshop.com` / **Password:** `employee123` (שיווק)
- **Email:** `maya@uzoshop.com` / **Password:** `employee123` (שירות לקוחות)
- **Email:** `eli@uzoshop.com` / **Password:** `employee123` (שירות לקוחות)

---

## 📁 מבנה הפרויקט

```
kanban-board/
├── backend/                    # שרת Node.js
│   ├── src/
│   │   ├── config/            # הגדרות (database, auth)
│   │   ├── controllers/       # לוגיקה עסקית
│   │   ├── middleware/        # auth, RBAC
│   │   ├── routes/            # API endpoints
│   │   ├── services/          # שירותים
│   │   ├── utils/             # פונקציות עזר
│   │   ├── app.ts             # Express app
│   │   └── server.ts          # שרת + Socket.io
│   ├── prisma/
│   │   ├── schema.prisma      # מבנה Database
│   │   └── seed.ts            # נתוני דוגמה
│   ├── uploads/               # קבצים מועלים
│   └── package.json
│
├── frontend/                   # אפליקציית React
│   ├── src/
│   │   ├── api/               # HTTP requests
│   │   ├── components/        # קומפוננטות UI
│   │   │   ├── atoms/         # כפתורים, inputs
│   │   │   ├── molecules/     # קארדים, טפסים
│   │   │   └── organisms/     # Kanban board
│   │   ├── hooks/             # React hooks
│   │   ├── pages/             # עמודים (Login, Dashboard)
│   │   ├── styles/            # CSS
│   │   ├── types/             # TypeScript types
│   │   ├── i18n/              # תרגומים לעברית
│   │   ├── App.tsx            # App ראשי
│   │   └── main.tsx           # Entry point
│   └── package.json
│
└── README.md                   # המסמך הזה
```

---

## 🚀 פקודות שימושיות

### Backend

```bash
cd backend

# הפעלת development server
npm run dev

# בניית production
npm run build
npm start

# Prisma
npx prisma studio        # פתיחת GUI לצפייה ב-DB
npx prisma migrate dev   # יצירת migration חדש
npm run seed             # איפוס נתוני דוגמה
```

### Frontend

```bash
cd frontend

# הפעלת development server
npm run dev

# בניית production
npm run build
npm run preview          # תצוגה מקדימה של build
```

---

## 🔧 קבצי הגדרות

### Backend `.env`

הקובץ `/backend/.env` מכיל:

```env
NODE_ENV=development
PORT=5000

DATABASE_URL="file:./dev.db"

JWT_SECRET=kanban_super_secret_jwt_key_2024
JWT_REFRESH_SECRET=kanban_super_secret_refresh_key_2024

FRONTEND_URL=http://localhost:5173

MAX_FILE_SIZE=52428800
UPLOAD_DIR=./uploads
```

### Frontend `.env`

הקובץ `/frontend/.env` מכיל:

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

---

## 📊 Database Schema

המערכת משתמשת ב-SQLite עם Prisma ORM. הטבלאות העיקריות:

- **Organization** - ארגון
- **Department** - מחלקות
- **User** - משתמשים
- **Board** - לוחות
- **Column** - עמודות בלוח
- **Card** - כרטיסי משימות
- **Comment** - תגובות
- **Checklist** - רשימות משימות
- **Asset** - קבצים
- **Activity** - פעילות
- **Notification** - התראות
- **RefreshToken** - טוקני רענון

---

## 🎯 מה נבנה?

### ✅ **הושלם**
1. ✅ מבנה פרויקט מלא (Backend + Frontend)
2. ✅ Database Schema מקיף עם Prisma
3. ✅ מערכת Authentication (JWT + bcrypt)
4. ✅ RBAC - הרשאות לפי תפקיד
5. ✅ API Routes (auth, boards, cards)
6. ✅ Socket.io לזמן אמת
7. ✅ ממשק התחברות בעברית
8. ✅ Dashboard ראשוני
9. ✅ נתוני Seed (ארגון, משתמשים, לוחות)
10. ✅ תרגומים לעברית מלאים
11. ✅ RTL support

### 🚧 **בהמשך (אפשר להוסיף)**
- 📋 לוח Kanban עם Drag & Drop
- 📁 מערכת העלאת קבצים מלאה
- 👥 ניהול משתמשים UI
- 📊 Dashboard עם גרפים
- 🔔 מרכז התראות
- 📱 שיפורים לנייד

---

## 🆘 פתרון בעיות

### הפורט 5000 תפוס
```bash
# שנה את PORT ב-backend/.env
PORT=5001

# ועדכן ב-frontend/.env
VITE_API_URL=http://localhost:5001/api
```

### שגיאת Prisma
```bash
cd backend
rm -rf node_modules
rm -f dev.db
npm install
npx prisma generate
npx prisma migrate dev
npm run seed
```

### שגיאת CORS
וודא ש-`FRONTEND_URL` ב-`backend/.env` תואם לכתובת ה-Frontend שלך.

---

## 📞 תמיכה

אם נתקלת בבעיות:
1. ודא ש-Node.js 18+ מותקן
2. בדוק שהפורטים 5000 ו-5173 פנויים
3. נסה `npm install` מחדש
4. בדוק את logs בטרמינל

---

## 📝 רישיון

MIT License - חופשי לשימוש מסחרי ואישי

---

**נבנה עבור UzoShop** 🛍️

**טכנולוגיות:** React, TypeScript, Node.js, SQLite, Prisma, Tailwind CSS, Socket.io

**שפה:** עברית מלאה עם RTL

**גרסה:** 1.0.0
