# תפעול למורה

משאבי הכיתה מופרדים משרת PlatformEngineer ומסומנים Project=technion-team-lab.
AWS account: 243124497044, region: eu-west-1, profile: adp.
EC2: i-0897976c65a1f9242, t3a.medium, דיסק מוצפן 40GB.
Elastic IP: 34.241.28.95. Security group: sg-016cb1e43476cc386; כניסה ציבורית רק ל־80 ו־443.
אין SSH פתוח. ניהול השרת באמצעות AWS Systems Manager.

## מה רץ
Reverse proxy בשם technion-proxy, ושמונה פרויקטי Compose:
technion-team, technion-lamis, technion-diana, technion-tolen, technion-losyan,
technion-yareen, technion-sirin, technion-mia.
כל פרויקט כולל web ומסד PostgreSQL משלו, עם Volume משלו. פורט המסד אינו מתפרסם.
קובצי ההפעלה והסיסמאות נמצאים ב־/opt/technion על השרת; אין להעתיק סיסמאות ללוגים.
הסקריפט /opt/technion/deploy.py הוא סקריפט תשתית מהימן, ואינו נשלף מקוד של תלמידה.
תמונות נשמרות ב־ECR ב־technion-team-lab/שם-הסביבה; מדיניות שמירה משאירה 20 בניות אחרונות.

## עצירה בין קורסים
אין להריץ בזמן בדיקות או פריסה. עצירת המכונה משביתה את אתר הכיתה ושומרת את הדיסק והמסדים:
```powershell
aws ec2 stop-instances --profile adp --region eu-west-1 --instance-ids i-0897976c65a1f9242
```
הפעלה חוזרת:
```powershell
aws ec2 start-instances --profile adp --region eu-west-1 --instance-ids i-0897976c65a1f9242
```
Elastic IP משאיר את כתובת האתר קבועה. גם מכונה עצורה עשויה לצבור עלויות אחסון ו־IP.
אין להפעיל terminate או למחוק Volumes לצורך עצירה זמנית.

## בדיקה לאחר הפעלה
פתחו https://technion.tech4b.org ואת /preview/team/health.
ב־GitHub Actions אפשר לפתוח את הריצה של הענף, לראות בדיקות ופריסה, ולהריץ מחדש job שנכשל זמנית.
אם שיניתם Dockerfile או requirements, בצעו Push כדי לבנות image חדש.
אם שיניתם את פרטי התשתית, יש לעדכן גם את workflow ואת הרשאות IAM; תלמידות אינן נדרשות לעשות זאת.

## המשך עבודה ובדיקה דרך Git
מתוך הענף classroom/team-lab אפשר לקרוא את המשימות ואת מחוון הבדיקה.
לאחר Push של תלמידה משווים את התיקייה שלה מול הבסיס ובודקים את ה־preview שלה.
לאחר אישור ממזגים PR אל classroom/team-lab, ולא אל main של הפרויקט הוותיק.
