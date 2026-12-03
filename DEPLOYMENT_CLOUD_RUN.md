# دليل التحويل والنشر المستقل على Google Cloud Run

يوضح هذا الدليل نتائج فحص الارتباطات السابقة ببيئة **Google AI Studio**، وكيفية تشغيل ونشر **تطبيق القراءة التفاعلية (براعم)** بشكل مستقل بالكامل على حسابك الشخصي في **Google Cloud Run** وربطه بنطاق خاص مثل `qiraa.brotes.com` مع قاعدة بيانات مستقلة ونظام مفاتيح ترخيص مستقل — **دون المساس أو إيقاف النشر الحالي**.

---

## 1. نتائج فحص الارتباطات ببيئة Google AI Studio

| المكوّن | الوضع السابق | الوضع بعد التعديل للاستقلالية الكاملة |
| --- | --- | --- |
| **متغيرات البيئة (`.env.example`)** | كان يحتوي على قوالب `GEMINI_API_KEY` و`APP_URL` الخاصة بمعاينة AI Studio رغم عدم استخدام Gemini API فعلياً. | تم تحديثه ليعمل بمتغيرات إنتاج مستقلة: `PUBLIC_APP_URL`، `STORAGE_DRIVER`، `FIRESTORE_PROJECT_ID`، `LICENSE_ENFORCEMENT`، `LICENSE_ADMIN_SECRET`. |
| **روابط المشاركة (`serverWebShare.ts`)** | كان يعتمد على ترويسة الطلب فقط لبناء الرابط، وقد ينتج رابط معاينة `ais-dev` إذا استُخدم من المعاينة. | أصبح يدعم `PUBLIC_APP_URL` (مثل `https://qiraa.brotes.com`) و`ALLOWED_ORIGINS` لبناء الروابط والتحقق من المصدر، مع دعم التغيير لأي نطاق مستقبلي عبر الإعدادات فقط دون تعديل الكود. |
| **قاعدة البيانات والتخزين** | ملف محلي داخل `.data/` فقط (يتأثر بإعادة تشغيل حاويات Cloud Run). | طبقة تخزين موحّدة `serverStorage.ts` تدعم **Google Cloud Firestore (Native Mode)** عبر معاملات ذرية (`runTransaction`) في حسابك على Cloud Run، مع خيار التخزين المحلي / قرص مرفق (`DATA_DIR`). |
| **نظام مفاتيح الترخيص (License Keys)** | لم يكن هناك نظام مستقل. | أُضيف نظام `serverLicense.ts` يصدر ويتحقق من مفاتيح `BRM-XXXX-XXXX-XXXX-XXXX` مشفرة بـ `SHA-256` في قاعدة بياناتك، ومستقلة تماماً عن روابط AI Studio أو `ais-dev`/`ais-pre` (تعمل افتراضياً على أي نطاق، ويمكن تقييدها بنطاق خاص عند الطلب). |
| **ملفات الخلفية والصوت (`public/assets/aistudio` و`audio`)** | مخزّنة محلياً داخل المشروع وتُقدَّم من الخادم نفسه (ليست روابط خارجية لـ AI Studio). | تم الإبقاء عليها كاملة داخل المشروع لضمان عمل كافة الأنشطة والخلفيات وجميع الملفات الصوتية (1075 ملفاً) دون أي فقدان. |
| **ملف `metadata.json` و`vite.config.ts`** | إعدادات مطلوبة لاستمرار عمل النسخة الحالية أثناء الانتقال. | تم الإبقاء على التوافق التام حتى لا تتأثر النسخة الحالية إطلاقاً، بينما يبني `Dockerfile` نسخة إنتاج خالصة لا تعتمد على Vite Dev Server. |

---

## 2. إعداد حساب Google Cloud الخاص بك (مرة واحدة)

1. سجّل الدخول إلى [Google Cloud Console](https://console.cloud.google.com) بحسابك الشخصي (`saidsbai82@gmail.com`) واختر أو أنشئ مشروعاً جديداً (مثلاً: `baraem-qiraa-prod`).
2. فعّل الخدمات التالية في المشروع:
   - **Cloud Run API** (`run.googleapis.com`)
   - **Cloud Build API** (`cloudbuild.googleapis.com`)
   - **Artifact Registry API** (`artifactregistry.googleapis.com`)
   - **Cloud Firestore API** (`firestore.googleapis.com`)
   - **Secret Manager API** (`secretmanager.googleapis.com`)
3. فعّل قاعدة بيانات **Firestore** في وضع **Native Mode** (مثلاً في منطقة `europe-west2` أو `europe-west1`).

---

## 3. النشر المستقل عبر Google Cloud Shell أو سطر الأوامر (`gcloud`)

ارفع مجلد المشروع كما هو إلى Cloud Shell أو جهازك، ثم نفّذ الأوامر التالية:

```bash
# 1) تحديد مشروعك ومنطقتك
export PROJECT_ID="your-gcp-project-id"
export REGION="europe-west1"
gcloud config set project "$PROJECT_ID"

# 2) تفعيل الـ APIs المطلوبة
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com firestore.googleapis.com secretmanager.googleapis.com

# 3) حفظ الأسرار بأمان في Secret Manager (لا تضعها في الكود أبداً)
printf "YOUR_STRONG_ADMIN_SECRET" | gcloud secrets create LICENSE_ADMIN_SECRET --data-file=-
printf "YOUR_RANDOM_64_CHAR_SESSION_SECRET" | gcloud secrets create SESSION_SECRET --data-file=-

# 4) النشر المباشر إلى Cloud Run باستخدام Dockerfile الجاهز
gcloud run deploy baraem-qiraa \
  --source . \
  --region "$REGION" \
  --platform managed \
  --allow-unauthenticated \
  --port 8080 \
  --memory 1Gi \
  --cpu 1 \
  --set-env-vars "NODE_ENV=production,STORAGE_DRIVER=firestore,PUBLIC_APP_URL=https://qiraa.brotes.com,ALLOWED_ORIGINS=https://qiraa.brotes.com,LICENSE_ENFORCEMENT=optional" \
  --set-secrets "LICENSE_ADMIN_SECRET=LICENSE_ADMIN_SECRET:latest,SESSION_SECRET=SESSION_SECRET:latest"
```

> **ملاحظة**: تأكد أن حساب الخدمة (Service Account) الخاص بخدمة Cloud Run يملك صلاحية `Cloud Datastore User` (`roles/datastore.user`) للكتابة والقراءة في Firestore.

---

## 4. النشر من خلال Google Cloud Console (الواجهة الرسومية)

1. افتح **Cloud Run** ← اضغط **Create Service** (إنشاء خدمة).
2. اختر **Continuously deploy from a repository** (ربط مستودع GitHub خاص بك يحتوي هذا المشروع) واختر خيار البناء via **Dockerfile**.
3. اضبط **Container port** على `8080`.
4. في قسم **Variables & Secrets**:
   - أضف المتغيرات:
     - `NODE_ENV` = `production`
     - `STORAGE_DRIVER` = `firestore`
     - `PUBLIC_APP_URL` = `https://qiraa.brotes.com`
     - `ALLOWED_ORIGINS` = `https://qiraa.brotes.com`
     - `LICENSE_ENFORCEMENT` = `optional` (أو `required` عند الرغبة في إلزام التفعيل بمفتاح ترخيص)
   - اربط الأسرار من Secret Manager: `SESSION_SECRET` و`LICENSE_ADMIN_SECRET` (و`ELEVENLABS_API_KEY` إذا احتجت استوديو الصوت).
5. في **Authentication** اختر **Allow unauthenticated invocations** ثم اضغط **Create**.

---

## 5. ربط النطاق الخاص (`qiraa.brotes.com`) وتغييره مستقبلاً

1. في **Cloud Run** ← افتح الخدمة `baraem-qiraa` ← تبويب **Integrations** أو **Manage Custom Domains** (أو عبر Cloud Load Balancing).
2. أضف النطاق المخصص `qiraa.brotes.com` وانسخ سجلات `CNAME` أو `A/AAAA` الظاهرة وأضفها في لوحة DNS لنطاق `brotes.com`.
3. بمجرد إصدار شهادة SSL التلقائية، سيعمل التطبيق مباشرة على `https://qiraa.brotes.com`.
4. **لتغيير النطاق مستقبلاً** (مثلاً إلى `app.newdomain.com`):
   - أضف ربط النطاق الجديد في Cloud Run وDNS.
   - حدّث فقط متغيري `PUBLIC_APP_URL` و`ALLOWED_ORIGINS` في إعدادات Cloud Run.
   - لن تتعطل روابط المشاركة الجديدة ولا مفاتيح الترخيص الحالية لأنها مستقلة عن أي URL ثابت.

---

## 6. إدارة مفاتيح الترخيص المستقلة (License Keys)

- افتح الإعدادات داخل التطبيق لتفعيل أي مفتاح ترخيص بصيغة `BRM-XXXX-XXXX-XXXX-XXXX`.
- لإنشاء مفتاح ترخيص جديد عبر الخادم (باستخدام `LICENSE_ADMIN_SECRET`):

```bash
curl -X POST https://qiraa.brotes.com/api/license/admin/create \
  -H "Authorization: Bearer YOUR_LICENSE_ADMIN_SECRET" \
  -H "Content-Type: application/json" \
  -d '{"label":"مدرسة براعم - رخصة سنوية","maxActivations":10,"validDays":365,"allowAnyDomain":true}'
```

- للتحقق من الحالة الصحية للخدمة على Cloud Run:
  `GET https://qiraa.brotes.com/healthz`
