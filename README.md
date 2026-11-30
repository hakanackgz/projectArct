# Flowly — React Native Proje Mimarisi

TypeScript ile yazılmış, katmanlı (MVVM tarzı) klasör yapısına sahip React Native örnek uygulaması. `useState`, `useEffect` ve `useRef` hooklarının kullanımını farklı ekranlarla gösterir.

![Uygulama ekrani](docs/ekran.png)

## Klasör Yapısı

```
src/
├── components/   Tekrar kullanılan UI parçaları (ui, profile, messages)
├── models/       Veri modelleri (Message)
├── router/       Navigasyon ve ekran tipleri
├── screens/      Ekranlar (home, profile, messages, reflexGame)
├── styles/       Ortak stiller
├── theme/        Renk paleti
└── utils/        Sabitler, ekran isimleri, yardımcı fonksiyonlar
```

## Ekranlar

- **Messages:** `useEffect` ile yükleme animasyonu, mesaj ekleme, "Okundu" işaretleme, okunmamış mesaj sayacı
- **Message Detail:** Mount / unmount yaşam döngüsü örneği
- **Reflex Game:** 5 saniyelik geri sayımlı refleks oyunu (`setInterval` + `useRef`)
- **Profile:** string, number, object ve array tipinde `useState` örnekleri
- **Home:** Ortak `Button` / `CustomText` component'leri ve yardımcı fonksiyonlar

## Diğer

- Uygulama adı **Flowly** olarak değiştirildi
- Özel uygulama ikonu (Android adaptive icon + iOS AppIcon)

## Çalıştırma

```bash
npm install
npx react-native start
npx react-native run-android
```
