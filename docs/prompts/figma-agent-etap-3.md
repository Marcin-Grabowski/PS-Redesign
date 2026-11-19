# Prompt dla Figma Agent — Etap 3: przepięcie tokenów na lokalne

Wklej poniższy tekst do agenta w pliku **A-Design-system**.

---

Pracujesz w pliku „A-Design-system”. Plik ma już **lokalne** kolekcje zmiennych (Primitive 328, Semantic 190, shadcn 18 w trybach Light/Dark) oraz lokalne style: 54 tekstu, 7 cieni `shadow/2xs…2xl`, 3 siatki `grid/*`, 2 gradienty. Komponenty i warstwy wciąż używają **zdalnych** odpowiedników z biblioteki „PS Lo-Fi” (ok. 17 000 powiązań zmiennych i ok. 1 300 użyć stylów).

**Zadanie:** na każdej stronie przepnij wszystkie powiązania ze zdalnych zmiennych i stylów na lokalne odpowiedniki **o tej samej nazwie**.

**Zakres powiązań:** wypełnienia, obrysy (kolor i grubość), padding, gap, promienie, szerokość/wysokość, krycie, typografia (font-size, line-height, weight, family, letter-spacing), efekty (offset, blur, spread, kolor), siatki; style tekstu, efektów, siatek i wypełnień.

**Zasady:**
1. Dopasowanie po pełnej nazwie i kolekcji (np. zdalne `Semantic / color/text/primary` → lokalne `Semantic / color/text/primary`). Nie zmieniaj wartości ani wyglądu — tylko źródło powiązania.
2. Zdalne zmienne z kolekcji Preline (`TailwindCSS`, `tw/gap`, `tw/padding`, `tw/border-width`, `tw/stroke-width`, `mode`, `Primitives`) przepnij na lokalny token o **identycznej wartości** (np. `tw/gap` 8 → `gap/2`, `tw/border-width` 1 → `border-width/thin`). Jeśli nie ma tokenu o tej wartości — nie zgaduj, zostaw i dopisz do raportu.
3. Jeśli lokalny odpowiednik nie istnieje — nie twórz nowych tokenów, zostaw powiązanie i dopisz do raportu.
4. **Nic nie usuwaj** — żadnych warstw, komponentów, wariantów, stron, zmiennych ani stylów. Nie zmieniaj nazw, właściwości komponentów, układu ani treści.
5. Nie podmieniaj zagnieżdżonych instancji zdalnych komponentów na lokalne — to osobny etap (Etap 4). Teraz tylko tokeny i style.
6. Pracuj strona po stronie w tej kolejności: Ikony (Icon) → Divider → Badge → Button → Button Icon → Link → Listy (List) → Breadcrumb → Anchor Nav → Tabs → Paginacja → Przełącznik → Checkbox → Radio → Pole tekstowe → Lista wyboru → Alert → Accordion → Card → Carousel → Cienie → Sekcje i wzorce.

**Kontrola po każdej stronie:**
- 0 zdalnych zmiennych i 0 zdalnych stylów na stronie (poza pozycjami z raportu),
- brak zmian wizualnych (porównaj zrzut przed i po).

**Raport końcowy** (tabela): strona | przepięte zmienne | przepięte style | pozostałe zdalne powiązania (nazwa, kolekcja, warstwa, powód).
