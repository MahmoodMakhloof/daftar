# دفتر المحل — Android APK

بيبني APK لتطبيق [دفتر المحل](https://dafter-mahal.vercel.app/app/) (Trusted Web Activity) بـ GitHub Actions ويرفعه في Release باسم `latest`.

- أي push على `main` أو تشغيل يدوي من تبويب **Actions → Build APK → Run workflow** بيبني نسخة جديدة.
- رابط التحميل الثابت: `https://github.com/MahmoodMakhloof/daftar/releases/download/latest/dafter-mahal.apk`

## مفتاح التوقيع (مهم للتحديثات)

لو مفيش secrets، كل build بيتوقّع بمفتاح مؤقت جديد، والعميل هيضطر يمسح التطبيق القديم قبل ما يسطّب الجديد.
عشان التحديثات تتسطّب فوق بعض، اعمل keystore مرة واحدة وحطه في **Settings → Secrets and variables → Actions**:

```bash
keytool -genkeypair -keystore android.keystore -alias dafter -keyalg RSA -keysize 2048 -validity 10000
base64 -w0 android.keystore   # انسخ الناتج
```

- `KEYSTORE_B64`: ناتج base64
- `KEYSTORE_PASSWORD`: كلمة السر اللي اخترتها (نفسها للـ store والـ key)

احتفظ بالملف وكلمة السر في مكان آمن.

بعد كل build، ملف `assetlinks.json` بيتنشر مع الـ Release: حطه على `https://dafter-mahal.vercel.app/.well-known/assetlinks.json` عشان التطبيق يفتح من غير شريط العنوان.
