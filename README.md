# Google SERP Test Task

Jednoduchá aplikace, která:

- zobrazí HTML stránku s jedním inputem,
- přijme klíčové slovní spojení,
- vrátí organické výsledky z 1. strany Google,
- umožní uložit výstup jako JSON,
- obsahuje unit testy,
- je připravena i pro Docker Compose.

## Použitá technologie

- Node.js
- Express
- Vanilla HTML + JS
- Node test runner
- Supertest
- SerpApi jako stabilní zdroj strukturovaných Google výsledků

## Spuštění lokálně

```bash
npm install
cp .env.example .env
# doplňte SERPAPI_KEY
npm start
```

Aplikace poběží na `http://localhost:3000`.

## Spuštění testů

```bash
npm test
```

## Docker Compose

```bash
cp .env.example .env
# doplňte SERPAPI_KEY
docker compose up --build
```

## Struktura výstupu

```json
{
  "query": "kotlin spring boot",
  "fetchedAt": "2026-03-26T12:00:00.000Z",
  "results": [
    {
      "position": 1,
      "title": "Example title",
      "link": "https://example.com",
      "snippet": "Example snippet"
    }
  ]
}
```

## Co ukázat ve videu

1. Zadání dotazu do inputu.
2. Zobrazení výsledků.
3. Stažení JSON souboru.
4. Spuštění `npm test` a ukázka zelených testů.
5. Krátké vysvětlení architektury.

## Poznámka

Řešení nepoužívá křehké parsování HTML Google stránky, ale API přístup. Je to stabilnější a lépe testovatelné.
