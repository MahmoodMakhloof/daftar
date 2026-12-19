// Generates the Android (Trusted Web Activity) project for دفتر المحل with Bubblewrap.
import { TwaManifest, TwaGenerator, ConsoleLog } from '@bubblewrap/core';
import Color from 'color';
const C = Color('#0a2540');

const HOST = 'dafter-mahal.vercel.app';
const manifestUrl = new URL(`https://${HOST}/app/manifest.json`);
const log = new ConsoleLog('generate');

const twa = await TwaManifest.fromWebManifest(manifestUrl.toString());
twa.packageId = 'app.dafter.mahal';
twa.host = HOST;
twa.name = 'دفتر المحل';
twa.launcherName = 'دفتر المحل';
twa.startUrl = '/app/';
twa.themeColor = twa.themeColorDark = C;
twa.navigationColor = twa.navigationColorDark = C;
twa.navigationDividerColor = twa.navigationDividerColorDark = C;
twa.backgroundColor = C;
twa.iconUrl = 'https://raw.githubusercontent.com/MahmoodMakhloof/daftar/main/icon-512.png';
twa.maskableIconUrl = 'https://raw.githubusercontent.com/MahmoodMakhloof/daftar/main/icon-maskable.png';
twa.orientation = 'portrait';
twa.display = 'standalone';
twa.fallbackType = 'customtabs';
twa.enableNotifications = false;
twa.appVersionName = process.env.APP_VERSION || '1.0.0';
twa.appVersionCode = Number(process.env.APP_VERSION_CODE || 1);
twa.signingKey = { path: './android.keystore', alias: 'dafter' };
twa.minSdkVersion = 24;

const errors = twa.validate?.();
if (errors) { console.error('manifest invalid:', errors); process.exit(1); }

await new TwaGenerator().createTwaProject('./twa', twa, log);
await twa.saveToFile('./twa/twa-manifest.json');
console.log('TWA project generated');
