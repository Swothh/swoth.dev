# Dokunsal bileşenler — uygulama planı

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Butonlar, kartlar, listeler ve bölüm etiketlerini B · Dokunsal stiline geçirmek; yerleşim aynı kalır.

**Architecture:** Tüm görsel değerler `src/styles/global.css` içinde açık/koyu tema tokenları olarak tanımlanır; `@layer components` altında birkaç ortak sınıf (`.btn`, `.btn--primary`, `.btn--icon`, `.raised-card`, `.tray`, `.tray-row`, `.chip`, `.panel`) bunları kullanır. Bileşenler yüzey/kenar/gölge için uzun Tailwind sınıfları yerine bu sınıfları alır; yerleşim sınıfları (grid, boşluk) Tailwind'de kalır.

**Tech Stack:** Astro 7, Tailwind 4, saf CSS.

**Spec:** `docs/superpowers/specs/2026-12-11-tactile-components-design.md`

## Global Constraints
- Yerleşim, tipografi ölçeği ve içerik değişmez.
- Renk paleti: `--paper`, `--surface`, `--ink`, `--accent` (#2450e6 / koyu #7894ff) aynen kalır; yeni tokenlar bunlardan türetilir.
- Gölgeler bariz, gradyanlar renkli görünmemeli (anti-hedef).
- `prefers-reduced-motion: reduce` altında `transform` ile yükselme yok.
- Odak halkası (`:focus-visible`) korunur.

## Review Focus
1. Koyu tema: her yeni yüzey koyu temada da kontrastlı ve gölgesi görünür olmalı → Task 5'te iki temada ekran görüntüsü.
2. Mobil (375px): tepsi satırlarının iç boşluğu taşmamalı, numara sütunu sıkışmamalı → Task 5'te mobil ekran görüntüsü.
3. Tepsideki satır ayırıcıları: üzerine gelinen satırın üstündeki ve altındaki çizgi kaybolmalı → Task 3'te tarayıcıda hover kontrolü.
4. Tema geçişi sırasında (glimm) gradyanlar ani sıçramamalı → mevcut 280ms renk geçişi korunur; Task 5'te tema değiştirilerek bakılır.
5. Linki olmayan proje satırı (`div`) hover'da kalkmamalı → `.tray-row` hover yalnızca `a.tray-row` için.

---

### Task 1: Tokenlar ve ortak sınıflar
**Files:** Modify `src/styles/global.css`
- [ ] `:root` ve `:root[data-theme='dark']` içine yükseltilmiş yüzey, tepsi, vurgu butonu, çip ve kart gölgesi tokenlarını ekle.
- [ ] `@layer components` altında `.btn`, `.btn--primary`, `.btn--icon`, `.raised-card` (+ `::before` maskeli nokta deseni), `.tray`, `.tray-row`, `.chip`, `.panel`, `.section-dot` sınıflarını yaz; reduced-motion kuralı ekle.
- [ ] `npm run build` → 0 error.

### Task 2: Butonlar
**Files:** `Hero.astro`, `Contact.astro`, `ThemeToggle.astro`, `Sidebar.astro` (mobil menü düğmesi + panel), `pages/blog/index.astro`, `pages/blog/[slug].astro` (geri butonu)
- [ ] "Say hello" → `.btn.btn--primary`; diğer pill butonlar → `.btn`; tema ve menü düğmeleri → `.btn.btn--icon`; mobil menü paneli → `.panel` + gölge.
- [ ] Build + tarayıcıda bak.

### Task 3: Öne çıkan kart, çipler, listeler
**Files:** `FeaturedProject.astro`, `ProjectList.astro`, `BlogList.astro`, `pages/blog/index.astro`, `pages/blog/[slug].astro` (etiketler)
- [ ] Kart → `.raised-card` (`hover:scale` kaldırılır); ok dairesi beyaz yükseltilmiş; çipler `.chip`.
- [ ] Liste kapsayıcıları `border-t` yerine `.tray`; satırlar `.tray-row`, `border-b` ve `hover:px-2` kaldırılır.
- [ ] Hover'da komşu ayırıcıların kaybolduğunu tarayıcıda kontrol et.

### Task 4: Etiket, teknoloji, zaman çizelgesi, blog yüzeyleri
**Files:** `SectionLabel.astro`, `Stack.astro`, `global.css` (timeline, prose blockquote/pre), `pages/blog/[slug].astro` (önceki/sonraki kartları)
- [ ] Etiket: başta `.section-dot`, renk `--muted`.
- [ ] Teknoloji kartı, blockquote, pre ve komşu yazı kartları → `.panel`.
- [ ] İlk zaman çizelgesi işaretçisi vurgu halkalı.

### Task 5: Doğrulama ve commit
- [ ] `npm run build` → 0 error, 0 warning.
- [ ] Açık + koyu, masaüstü + 375px ekran görüntüleri; Review Focus maddeleri.
- [ ] `.superpowers/` → `.gitignore`; spec, plan ve kod tek commit.
