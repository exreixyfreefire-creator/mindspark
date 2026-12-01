# PWABuilder Fullscreen & Safe App Packaging Guide (Android & Windows)

## 1. Chrome Top Bar / Address Bar එක සම්පූර්ණයෙන්ම ඉවත් කිරීම (Android Fullscreen APK)
PWABuilder එකෙන් Android APK එකක් සාදන විට උඩින් Chrome URL Bar එක පෙන්වන්නේ Digital Asset Links (`assetlinks.json`) සත්‍යාපනය නොවූ විටය. මෙය නිවැරදි කිරීමට:

1. මෙම Next.js ප්‍රොජෙක්ට් එක **Vercel** වෙත Deploy කරන්න (`https://your-app.vercel.app`).
2. [PWABuilder.com](https://www.pwabuilder.com/) වෙත ගොස් ඔබේ Vercel URL එක ලබා දී **Android Package (TWA)** generate කරන්න.
3. PWABuilder විසින් ලබා දෙන **`assetlinks.json`** ගොනුවේ ඇති `sha256_cert_fingerprints` අගය කොපි කර, මෙම ප්‍රොජෙක්ට් එකේ `public/.well-known/assetlinks.json` ගොනුවට paste කර නැවත Vercel වෙත Deploy කරන්න.
4. `https://your-app.vercel.app/.well-known/assetlinks.json` බ්‍රව්සරයෙන් ඕපන් වන බව තහවුරු කරන්න.
5. දැන් APK එක Install කළ විට **Chrome අයිකන් හෝ URL Bar කිසිවක් නොමැතිව 100% Fullscreen Native App එකක් ලෙස** ක්‍රියාත්මක වේ!

---

## 2. Windows වල "Unsafe App / SmartScreen Warning" ඉවත් කිරීම
Windows පරිගණකවල PWABuilder `.msix` ගොනුවක් සෘජුවම sideload කරන විට Microsoft විසින් Code-Sign කර නැති නිසා **"Windows protected your PC / Untrusted App"** අනතුරු ඇඟවීම පෙන්වයි. මෙය නීත්‍යානුකූලව හා සම්පූර්ණයෙන්ම ඉවත් කිරීමට ක්‍රම 2ක් ඇත:

### ක්‍රමය A (නොමිලේ & ක්ෂණික — Zero Warnings): Native Edge / Chrome PWA Install
- මෙම ඇප් එකේ `manifest.json` තුළ `"display_override": ["window-controls-overlay", "standalone"]` සක්‍රිය කර ඇත.
- Windows පරිශීලකයන් Chrome හෝ Edge හරහා වෙබ්සයිට් එකට ගොස් Address Bar එකේ ඇති **Install App (⊕)** ක්ලික් කළ විට **කිසිදු SmartScreen අනතුරු ඇඟවීමකින් තොරව** Windows Start Menu & Taskbar වල Fullscreen Desktop App එකක් ලෙස ස්ථාපනය වේ!

### ක්‍රමය B (PWABuilder `.msix` Package සඳහා): Microsoft Store Publish
- PWABuilder වෙතින් **Windows Store Package (`.msixbundle`)** ලබාගෙන **Microsoft Partner Center (Microsoft Store)** හරහා publish කරන්න.
- Microsoft Store විසින් ඔබේ ඇප් එක **Microsoft Trusted Certificate** එකකින් ස්වයංක්‍රීයව Sign කරන බැවින් Windows 10/11 වල කිසිදු Security Warning එකක් නොඑයි.

---

## 3. Android Play Protect Warning ඉවත් කිරීම
- සාමාන්‍යයෙන් අත්සන් නොකළ (unsigned) හෝ unknown-source APK ස්ථාපනයේදී Play Protect අනතුරු ඇඟවීම් පෙන්වයි.
- PWABuilder හරහා **Google Play Store (`.aab` Android App Bundle)** ලබාගෙන Google Play Console වෙත upload කිරීමෙන් (හෝ Google Play App Signing භාවිතයෙන්) Android පරිශීලකයන්ට 100% Safe Verified App එකක් ලෙස ලබා දිය හැක.
- සෘජු APK බෙදාහැරීමේදී PWABuilder හි **Sign with your own Keystore (`.keystore`)** භාවිතා කර එකම Keystore එක දිගටම භාවිතා කරන්න.
