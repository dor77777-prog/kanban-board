# 🌐 מדריך פריסה - Render.com

המדריך הזה יעזור לך לפרוס את מערכת Kanban ל-**Render.com** בחינם, כך שכל אחד יוכל לגשת אליה דרך הדפדפן.

## 🎯 למה Render.com?

✅ **חינמי לגמרי** - לא צריך כרטיס אשראי
✅ **פשוט להגדיר** - רק 5 דקות
✅ **PostgreSQL חינמי** - Database מוכן
✅ **SSL אוטומטי** - HTTPS מובנה
✅ **יוצר כתובת** - למשל `https://uzoshop-kanban.onrender.com`

---

## 📋 שלב 1: הכנת הקוד (כבר עשינו!)

המערכת כבר מוכנה לפריסה! 🎉

הקוד תומך ב:
- ✅ **PostgreSQL** לייצור (production)
- ✅ **SQLite** לפיתוח מקומי (development)

---

## 🚀 שלב 2: העלאה ל-GitHub

### אם עוד לא העלית ל-GitHub:

```bash
# 1. צור repository חדש ב-GitHub בשם kanban-board

# 2. העלה את הקוד:
git remote add origin https://github.com/YOUR_USERNAME/kanban-board.git
git branch -M main
git push -u origin main
```

✅ **אם כבר העלית** - אפשר לדלג לשלב הבא!

---

## 📦 שלב 3: הרשמה ל-Render.com

1. 🌐 גש ל-**https://render.com**
2. 🔗 לחץ **"Get Started for Free"**
3. 🔐 התחבר עם **GitHub** (לחץ "Sign up with GitHub")
4. ✅ אשר גישה ל-Render

---

## 🗄️ שלב 4: יצירת Database (PostgreSQL)

1. בדף הבית של Render, לחץ **"New +"** → **"PostgreSQL"**
2. מלא פרטים:
   - **Name**: `kanban-db`
   - **Database**: `kanban_production`
   - **User**: השאר ברירת מחדל
   - **Region**: `Frankfurt (EU Central)` (קרוב לישראל)
   - **PostgreSQL Version**: השאר ברירת מחדל
   - **Plan**: **Free** ✅
3. לחץ **"Create Database"**

⏳ **רגע...** המערכת יוצרת את ה-Database (30-60 שניות)

4. כשזה מוכן, **העתק את ה-Internal Database URL**:
   - בעמוד ה-Database, גלול למטה ל-**"Connections"**
   - העתק את **"Internal Database URL"** (זה נראה כמו `postgres://...`)
   - **שמור את זה!** נצטרך אותו בשלב הבא

---

## 🖥️ שלב 5: פריסת Backend

1. חזור לדף הבית, לחץ **"New +"** → **"Web Service"**
2. **Connect Repository**:
   - לחץ **"Connect account"** אם זו הפעם הראשונה
   - בחר את ה-repository **"kanban-board"**
   - לחץ **"Connect"**
3. מלא פרטים:
   - **Name**: `kanban-backend` (זה יהיה חלק מה-URL)
   - **Region**: `Frankfurt (EU Central)`
   - **Branch**: `main` (או `master`)
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install && npx prisma generate && npx prisma migrate deploy`
   - **Start Command**: `npm start`
   - **Plan**: **Free** ✅

4. **Environment Variables** (משתני סביבה):

   לחץ **"Add Environment Variable"** וצור את המשתנים הבאים:

   | Key | Value |
   |-----|-------|
   | `NODE_ENV` | `production` |
   | `DATABASE_URL` | **הדבק כאן את Internal Database URL שהעתקת!** |
   | `JWT_SECRET` | `kanban_super_secret_jwt_2024_production` |
   | `JWT_REFRESH_SECRET` | `kanban_refresh_secret_2024_production` |
   | `FRONTEND_URL` | `https://kanban-frontend.onrender.com` (נעדכן בהמשך) |
   | `PORT` | `10000` |

5. לחץ **"Create Web Service"**

⏳ **רגע...** Render בונה ומפרסם את ה-Backend (2-5 דקות)

6. **העתק את כתובת ה-Backend**:
   - למשל: `https://kanban-backend.onrender.com`

---

## 🎨 שלב 6: פריסת Frontend

1. חזור לדף הבית, לחץ **"New +"** → **"Static Site"**
2. בחר את ה-repository **"kanban-board"**
3. מלא פרטים:
   - **Name**: `kanban-frontend`
   - **Region**: `Frankfurt (EU Central)`
   - **Branch**: `main`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`

4. **Environment Variables**:

   | Key | Value |
   |-----|-------|
   | `VITE_API_URL` | `https://kanban-backend.onrender.com/api` (**שנה ל-URL שהעתקת!**) |
   | `VITE_SOCKET_URL` | `https://kanban-backend.onrender.com` |

5. לחץ **"Create Static Site"**

⏳ **רגע...** Render בונה ומפרסם את ה-Frontend (2-3 דקות)

---

## 🔄 שלב 7: עדכון Backend עם כתובת Frontend

1. חזור ל-**Backend Service** שיצרת
2. לחץ **"Environment"** בתפריט השמאלי
3. ערוך את `FRONTEND_URL`:
   - שנה את הערך ל-URL של ה-Frontend שקיבלת
   - למשל: `https://kanban-frontend.onrender.com`
4. לחץ **"Save Changes"**

⏳ ה-Backend יבצע redeploy אוטומטי (1-2 דקות)

---

## 🌱 שלב 8: אכלוס נתוני דוגמה (Seed)

כדי ליצור את המשתמשים והמחלקות לדוגמה:

### אופציה א': דרך Render Shell (מומלץ)

1. כנס ל-**Backend Service** ב-Render
2. לחץ **"Shell"** בתפריט העליון
3. הרץ:
   ```bash
   npm run seed
   ```

### אופציה ב': דרך Prisma Studio (להמשך)

1. התקן Prisma CLI מקומית:
   ```bash
   npm install -g prisma
   ```
2. חבר ל-Database (השתמש ב-External Database URL):
   ```bash
   DATABASE_URL="postgres://..." npx prisma studio
   ```
3. הוסף נתונים ידנית

---

## ✅ זהו! המערכת פועלת! 🎉

### הכניסה למערכת:

🌐 **כתובת:** `https://kanban-frontend.onrender.com` (ה-URL שקיבלת)

🔐 **חשבונות לדוגמה** (אחרי seed):

| תפקיד | Email | סיסמא |
|------|-------|-------|
| 👑 מנהל ראשי | `admin@uzoshop.com` | `admin123` |
| 👨‍💼 מנהל שיווק | `marketing@uzoshop.com` | `manager123` |
| 👨‍💼 מנהל ש"ל | `cs@uzoshop.com` | `manager123` |
| 👤 עובד | `noa@uzoshop.com` | `employee123` |

---

## ⚠️ הגבלות Free Tier

### Render Free Plan:
- ✅ **Database:** 1GB storage, מספיק ל-~10,000 משימות
- ⏸️ **Web Service:** "נרדם" אחרי 15 דקות ללא שימוש
  - פתיחה ראשונה אחרי "שינה" לוקחת ~30-60 שניות
  - שימוש רגיל - מהיר מאוד
- 📊 **Bandwidth:** 100GB/חודש (יותר ממספיק)
- 🕐 **Uptime:** 750 שעות/חודש

### אם צריך יותר:
- 💳 **Paid Plan**: $7/חודש (שרת תמיד פעיל, ללא "שינה")
- 🗄️ **Database Upgrade**: יותר storage

---

## 🔧 עדכונים עתידיים

כשאתה עושה שינויים בקוד:

```bash
git add .
git commit -m "תיאור השינוי"
git push
```

✅ Render יזהה את ה-push וידפלוי אוטומטית! (Auto Deploy)

---

## 🆘 פתרון בעיות

### הבקשות נכשלות (CORS Error)
- ✅ וודא ש-`FRONTEND_URL` ב-Backend תואם ל-URL של ה-Frontend

### הקשר ל-Database נכשל
- ✅ וודא ש-`DATABASE_URL` מכיל את ה-**Internal** Database URL
- ✅ וודא שה-Database ו-Backend באותו Region

### Build נכשל
- 📋 בדוק את ה-Logs ב-Render (לחץ "Logs" בתפריט)
- 🔄 נסה Manual Deploy (לחץ "Manual Deploy" → "Deploy latest commit")

### השרת איטי
- ⏰ זה נורמלי בפתיחה ראשונה (אחרי 15 דקות שינה)
- 💡 פתרון: שדרג ל-Paid Plan ($7/חודש)

---

## 🎁 חלופות ל-Render

אם Render לא עובד טוב, יש עוד אפשרויות חינמיות:

### Railway.app
- 💵 $5 קרדיט חינמי/חודש
- ⚡ מהיר יותר
- 📝 דומה מאוד ל-Render

### Fly.io
- 🆓 Free tier עם limits
- 🌍 Edge computing

### Vercel (Frontend בלבד)
- ⚡ מהיר מאוד ל-Frontend
- 🔗 צריך Backend נפרד

---

## 📧 שיתוף עם הצוות

כשהמערכת פועלת, שתף עם הצוות:

📩 **הודעה לשליחה:**

```
היי צוות! 👋

מערכת ניהול המשימות החדשה שלנו מוכנה! 🎉

🌐 כתובת: https://kanban-frontend.onrender.com

🔐 פרטי התחברות שלך:
Email: [EMAIL]
Password: [PASSWORD]

המערכת בעברית מלאה, עם לוחות Kanban, משימות, התראות ועוד.

אם יש בעיות - ספר לי!
```

---

## 🎊 סיכום

עכשיו המערכת שלך:
- ✅ **זמינה 24/7** ברשת
- ✅ **כתובת קבועה** (https://...)
- ✅ **חינמית לגמרי**
- ✅ **HTTPS מאובטח**
- ✅ **כל הצוות יכול להיכנס**
- ✅ **עדכונים אוטומטיים** (דרך git push)

**זה הכל! המערכת שלך חיה! 🚀**
