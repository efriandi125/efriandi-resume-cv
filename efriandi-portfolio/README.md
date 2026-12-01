# Portofolio Efriandi (React 19 + Vite)

## Menjalankan
Prasyarat: Node.js 20.19 atau lebih baru.

    npm install
    npm run dev       # development di http://localhost:5173
    npm run build     # hasil build ke folder dist/
    npm run preview   # pratinjau hasil build

## Struktur
- src/data.js      : seluruh konten CV (ubah di sini)
- src/components/  : Header, Hero, Section, Experience, Projects, Skills, Education, Contact, Footer
- src/hooks/       : useTheme (mode terang/gelap)
- src/styles.css   : gaya global dan tema

## CI (GitHub Actions)
Workflow ada di `.github/workflows/ci.yml`. Berjalan pada push ke `main`, pull request,
dan manual (workflow_dispatch): `npm ci` lalu `npm run build` di Node 20 dan 22,
dan menyimpan folder `dist` sebagai artifact (Node 22). Commit `package-lock.json`
agar `npm ci` berjalan.
