/** Sitenin her yerinde gecen sabitler. Adresler App Store Connect'e verildi. */
export const site = {
  ad: "Sportner",
  alan: "https://sportner.app",
  slogan: "Şehrindeki sporu bul, katıl, oynat.",
  aciklama:
    "Sportner; halı saha, basketbol, koşu, voleybol, yoga ve daha fazlası için " +
    "oyuncu arayanla oynamak isteyeni buluşturan bir topluluk uygulaması. " +
    "Yakınındaki etkinlikleri haritada gör, seviyene uygun olanı seç, katıl.",
  destekEposta: "destek@sportner.app",
  instagram: "https://www.instagram.com/sportner.app/",
  appStore: "https://apps.apple.com/tr/app/sportner/id6805766485",
  googlePlay:
    "https://play.google.com/store/apps/details?id=com.yagizerdenler.sportner",
} as const;

export const yasalBaglantilar = [
  { ad: "Destek", yol: "/destek/" },
  { ad: "Gizlilik Politikası", yol: "/gizlilik/" },
  { ad: "KVKK Aydınlatma Metni", yol: "/kvkk/" },
  { ad: "Hesap ve Veri Silme", yol: "/hesap-silme/" },
  { ad: "Yasal Bilgiler", yol: "/yasal/" },
] as const;
