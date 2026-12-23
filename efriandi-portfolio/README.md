# Portofolio Efriandi (React 19 + Vite)

## Menjalankan
Prasyarat: Node.js 20.19 atau lebih baru.

    npm install
    npm run dev       # development di http://localhost:5173
    npm run build     # hasil build ke folder dist/
    npm run preview   # pratinjau hasil build

## Struktur
- src/data.js      : seluruh konten CV (ubah di sini)
- src/components/  : Header, Hero, Section, Experience, Projects, Portfolio, Skills, Education, Footer
- src/hooks/       : useTheme (mode terang/gelap)
- src/styles.css   : gaya global dan tema

## CI (GitHub Actions)
Workflow ada di `.github/workflows/ci.yml`. Berjalan pada push ke `main`, pull request,
dan manual (workflow_dispatch): `npm ci` lalu `npm run build` sesuai versi Node di `.nvmrc`,
serta menyimpan folder `dist` sebagai artifact. Commit `package-lock.json` agar `npm ci` berjalan.

## CD (GitHub Pages)
Workflow ada di `.github/workflows/cd.yml`. Berjalan otomatis setelah workflow `CI` selesai sukses
di branch `main` (mengambil artifact `dist` dari CI tanpa perlu build ulang) atau secara manual
(`workflow_dispatch`). Pastikan di pengaturan repositori GitHub:
**Settings → Pages → Build and deployment → Source** diatur ke **GitHub Actions**.
