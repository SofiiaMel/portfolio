# Zasady projektu

Portfolio UX/UI Sofii Melnychuk. React + TypeScript + Vite.

## Praca z kodem
- używaj tylko tokenów z `src/styles/tokens.css`, nie wpisuj kolorów ręcznie
- każdy nowy komponent dodaj do styleguide'u (`src/pages/Styleguide.tsx`, adres `#styleguide`)
- ekrany składaj z istniejących komponentów; jeśli czegoś brakuje, najpierw zapytaj
- każdy tekst pisz po polsku i angielsku: `T('po polsku', 'in English')`
- sprawdzaj wygląd na telefonie, kontrast (WCAG AA) i obsługę klawiaturą
- nazwy tokenów są takie same jak zmienne w Figmie (`color/text/primary` to `--color-text-primary`), nie zmieniaj ich po jednej stronie
- źródłem prawdy dla wyglądu jest projekt w Figmie (https://www.figma.com/design/KqmlGeHGBpGeB2xrwEt1G7/Portfolio_Melnychuk_Sofiia), nie dopowiadaj elementów, których tam nie ma

## Praca z Gitem
- każdy komponent i ekran rób na osobnej gałęzi
- commit rób dopiero, gdy potwierdzę, że wynik jest dobry
- opisy commitów pisz po polsku, krótko i konkretnie
- przed cofnięciem lub usunięciem zmian zawsze zapytaj
- nigdy nie używaj `git push --force`
- nie commituj haseł ani kluczy API

## Gdzie co jest
- `src/pages/` podstrony: Home, Projects, CaseBalanse, About, Contact, Styleguide
- `src/components/` wspólne elementy: nagłówek, stopka, przyciski, tagi, ikony
- `src/lib/site.ts` linki, email i telefon
- `src/lib/effects.ts` animacje
- `public/img/` obrazy

## Jeszcze do zrobienia (celowe zaślepki, nie wymyślaj treści)
- plik PDF z CV: komponent `CvButton` w `src/components/ui.tsx`
- linki „Zobacz na żywo” i „Prototyp w Figmie”: `ButtonSoon`
- numer telefonu: `PHONE` w `src/lib/site.ts`
- case study poza BalanSe
