# ירין — עוגות לאירועים

זו משימה קטנה על קוד שכבר עובד. מותר להיעזר בדוגמאות ולשאול שאלות.
עובדים רק בתיקייה `classroom-team-lab/features/events`.
הענף שלך: `classroom/yareen`. בסיס ה־PR: `classroom/team-lab`.

## כניסה ראשונה
```powershell
git clone --branch classroom/team-lab https://github.com/moshegabayinfo-cpu/piece-of-cake.git
cd piece-of-cake
git fetch origin
git switch --track origin/classroom/yareen
cd classroom-team-lab
Copy-Item .env.example .env
docker compose up -d --build
```
פתחו `http://localhost:8090/feature/events`. יש שני מוצרים בהתחלה.
אם שכבר שכפלתן את המאגר: היכנסו אליו, שמרו שינויים קיימים לפני מעבר ענף, והריצו `git fetch origin` ואז `git switch classroom/yareen`.

## שבעה שינויים קטנים
1. **HTML:** ב־`page.html`, מתחת ל־h1, הוסיפו `<p>` עם משפט על עוגות לאירועים.
2. **CSS:** ב־`style.css` שנו את צבע הכותרת לצבע לבחירתכן.
3. **Python:** ב־`settings.py` שנו את TITLE ל־`עוגות לאירועים — הבחירה של ירין`.
4. **SQL:** ב־`data.sql` הוסיפו מוצר שלישי במחיר 110. תנו לו slug בשם `third`.
   הוסיפו פסיק אחרי הרשומה השנייה; השאירו את `ON CONFLICT` בסוף.
5. **Jinja2:** בתוך הלולאה ב־`page.html` הציגו מחיר באמצעות `{{ item.price }} ₪` בתוך פסקה.
6. **JavaScript:** ב־`script.js` החליפו את `true` בתנאי מתאים: כשהשדה ריק הציגו הכול; אחרת הציגו רק מחיר קטן או שווה לתקציב. רמז: `text === ''`, `price <= budget`, והאופרטור `||`.
7. **Docker:** ב־`docker.env` שנו את הטקסט ל־`הסניף של ירין`.
   זהו env_file שמוזרק לקונטיינר. הריצו שוב `docker compose up -d --build --force-recreate web`.
   השרת קורא את קובץ ה־SQL בזמן עלייה, ולכן גם המוצר השלישי יופיע.

## בדיקה והגשה
השלימו `checks.md`, כולל ארבע תשובות קצרות. תקציב 100 אמור להציג מוצר אחד (80), 110 שניים (80 ו־110), 0 אף מוצר, ושדה ריק שלושה.
```powershell
docker compose ps
docker compose logs --tail 30 web
git status
git add features/events
git commit -m "Complete events classroom task"
git push -u origin classroom/yareen
```
עקבו אחר **Actions → Technion team lab**. בדיקות ירוקות מאפשרות פריסה אוטומטית לסביבתכן.
פתחו PR מהענף שלכן אל `classroom/team-lab` וצרפו תיאור קצר, תמונה וקישור לתצוגה.
אין למזג עצמאית לפני בדיקת מורה. גם Push בלבד נשמר וניתן לבדיקה.

## מה לא צריך לעשות
לא מתקינים PostgreSQL במחשב — Compose מריץ אותו. לא מכניסים סיסמאות ל־Git.
לא משנים את תיקיות החברות או את קובצי התשתית. אין צורך למחוק Volume כדי לעדכן נתוני seed.
