# Dokunsal bileşenler — tasarım

**Tarih:** 2026-12-11 · **Boyut:** küçük değişiklik (yalnızca stil)

## Amaç
Yerleşimden memnunuz; butonlar, kartlar ve bölümler daha "bitmiş" ve karakterli görünsün. Kimlik (krem kâğıt, Manrope, tek mavi vurgu, yumuşak köşeler) korunur, bileşenlere derinlik ve doku eklenir.

## Hedefler / hedef olmayanlar
- **Hedef:** butonlar, kartlar, listeler, bölüm etiketleri ve çipler B · Dokunsal diline geçer; açık ve koyu temada aynı kalitede.
- **Hedef değil:** yerleşim, tipografi ölçeği, içerik, yeni bölüm ya da animasyon sistemi.
- **Anti-hedef:** "skeuomorfik" ağırlık — gölgeler bariz, gradyanlar renkli görünürse başarısız sayılır. Sade his kaybolmamalı.

## Yaklaşımlar
- A · Rafine (çizgi + ince ışık): en düşük risk, değişim fark edilmeyebilir.
- **B · Dokunsal (seçilen):** yükseltilmiş butonlar, gölgeli/dokulu kartlar, tepsi içinde liste. Görünür yenilik, kimlik korunur.
- C · Editoryal (keskin + mono): karakteri en çok değiştiren; yerleşimden memnun olunan bir site için fazla.

## Tasarım
- **Tokenlar** (`global.css`): `--raised-bg`, `--raised-border`, `--raised-shadow`, `--raised-highlight`, `--tray-bg`, `--accent-glow` gibi değişkenler; her biri için koyu tema karşılığı. Bileşenler sınıf yardımcılarıyla (`.btn`, `.btn--primary`, `.tray`, `.raised-card`) bunları kullanır, böylece Tailwind sınıf yığınları kısalır.
- **Butonlar:** ikincil buton = hafif dikey gradyan + 1px kenar + üstte iç ışık + küçük gölge; basınca (`:active`) gölge içeri çöker. Birincil buton ("Say hello") = mavi gradyan + mavi parıltılı gölge. Kapsam: Hero "Say hello", iletişim linkleri, blog "Back to writing", tema düğmesi, mobil menü düğmesi ve açılır menü paneli.
- **Öne çıkan kart:** gölgeli yüzey, sağ altta hafif mavi ışıma ve köşegen maskeli nokta deseni; üzerine gelince biraz yükselir (mevcut `scale` yerine `translateY` + gölge büyür). Mevcut daisy işaretleri kalır.
- **Listeler** (projeler, ana sayfa ve blog sayfası yazıları): satırlar tek bir tepsi içinde; üzerine gelinen satır beyaz/yüzey rengi kart olarak "kalkar". Mevcut `hover:px-2` kayması kaldırılır.
- **Bölüm etiketleri:** başta mavi nokta + halka; renk `--faint` yerine `--muted`.
- **Çipler:** yarı saydam açık zemin + ince kenar.
- **Teknoloji kartı, zaman çizelgesi işaretçisi, blog alıntı/kod blokları:** aynı yüzey tokenlarıyla tutarlı hâle gelir.
- **Erişilebilirlik:** odak halkası korunur; `prefers-reduced-motion` altında yükselme hareketleri kapalı.

## Uygulayana kalanlar
Gölge/gradyan değerlerinin koyu temada ince ayarı, nokta deseninin yoğunluğu, mobilde tepsi iç boşlukları.
