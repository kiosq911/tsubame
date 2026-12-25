// Created: 2026-12-25
// Updated: 2026-12-25 19:18
// source.json（SideStore / AltStore のソース）の先頭に新しい版を足す
// 使い方: node scripts/update-source.mjs <タグ> <IPA のパス> <IPA の URL> <リリースの説明>
// AltStore の書式（versions・appPermissions）と、SideStore の書式（app 直下の version・downloadURL・permissions）の両方を書く
import { readFileSync, statSync, writeFileSync } from 'node:fs';

const [, , tag, ipaPath, ipaUrl, notes = ''] = process.argv;
if (!tag || !ipaPath || !ipaUrl) {
  console.error('使い方: node scripts/update-source.mjs <タグ> <IPA のパス> <IPA の URL> [説明]');
  process.exit(1);
}

const SOURCE = 'source.json';
const version = tag.replace(/^v/, '');
const size = statSync(ipaPath).size;
const date = new Date().toISOString();
const ICON = 'https://raw.githubusercontent.com/kiosq911/tsubame/main/icon.png';
// アプリの Info.plist にある説明と揃える（app.json の expo-calendar の calendarPermission）
const CALENDAR_USAGE = '仕事とプライベートの予定を1つの画面に重ねて見るため、カレンダーを読みます。';

const source = JSON.parse(readFileSync(SOURCE, 'utf8'));
let app = source.apps.find((a) => a.bundleIdentifier === 'com.kiosq911.tsubame');
if (!app) {
  app = {
    name: 'つばめかれんだー',
    bundleIdentifier: 'com.kiosq911.tsubame',
    developerName: 'kiosq911',
    subtitle: '予定を重ねるカレンダー',
    localizedDescription:
      '仕事・私用・シフトなど別々の予定を、1つの画面に重ねて見るカレンダーです。開発中の版です。',
    iconURL: ICON,
    tintColor: '1B1F3B',
    category: 'utilities',
    versions: [],
    appPermissions: {
      entitlements: [],
      privacy: { NSCalendarsUsageDescription: CALENDAR_USAGE, NSCalendarsFullAccessUsageDescription: CALENDAR_USAGE },
    },
    permissions: [{ type: 'calendars', usageDescription: CALENDAR_USAGE }],
    screenshotURLs: [],
  };
  source.apps.push(app);
}

// 同じ版がすでにあれば入れ替える（同じタグでビルドし直したとき）
app.versions = app.versions.filter((v) => v.version !== version);
app.versions.unshift({
  version,
  buildVersion: '1',
  date,
  localizedDescription: notes,
  downloadURL: ipaUrl,
  size,
  minOSVersion: '15.1',
});

// SideStore が読む、app 直下の「最新の版」
Object.assign(app, {
  version,
  versionDate: date,
  versionDescription: notes,
  downloadURL: ipaUrl,
  size,
});

writeFileSync(SOURCE, JSON.stringify(source, null, 2) + '\n');
console.log(`source.json に ${tag}（${size} バイト）を足しました`);
