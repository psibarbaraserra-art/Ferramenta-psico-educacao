# Identidade visual — Psique Ferramentas

Verde oliva, creme e dourado. Estilo suave, minimalista, com cara de "caderno clínico".

## Cores (modo claro)

| Uso | Nome | Código |
|---|---|---|
| Fundo da página | Creme | `#F6F2E9` |
| Fundo dos cartões | Creme claro | `#FFFDF8` |
| Linhas e bordas | Areia | `#E4DCCB` |
| Texto principal | Verde quase preto | `#2F3326` |
| Texto secundário | Cinza oliva | `#73766A` |
| Cor principal (botões) | Verde oliva | `#6B7A4B` |
| Oliva escuro (títulos da marca, hover) | Oliva profundo | `#4F5B36` |
| Fundo suave de destaque | Oliva claro | `#E7EADB` |
| Destaque / detalhes | Dourado | `#B08D4F` |
| Fundo suave dourado | Dourado claro | `#F1E6CF` |

**Cores de status** (níveis de resultado, do mais leve ao mais intenso):
`#7F9461` (verde) · `#C3A257` (mostarda) · `#C2875A` (terracota) · `#A85E57` (vinho)

## Cores (modo escuro)

Fundo `#1B1D16` · cartões `#24271E` · bordas `#363A2C` · texto `#ECE7D8` · texto secundário `#A6A797` ·
oliva `#A4B27C` · oliva profundo `#C3CF9C` · oliva suave `#2F3427` · dourado `#D3B57A` · dourado suave `#3A3324` ·
status `#9DB07C` · `#D7BA73` · `#D79F73` · `#D08880`

## Fontes (Google Fonts, gratuitas)

- **Títulos:** Cormorant Garamond (peso 500/600; itálico para frases de efeito)
- **Textos e botões:** Manrope (pesos 400 a 700)

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Manrope:wght@400;500;600;700&display=swap">
```

## Formas e detalhes

- Cantos arredondados: cartões 18px, botões 14px, etiquetas e chips totalmente redondos (999px).
- Cartões: fundo creme claro, borda fina areia, sombra muito leve.
- "Sobretítulos" (eyebrow): letras pequenas, MAIÚSCULAS, espaçadas, em dourado.
- Botão principal: fundo oliva com texto creme; botão secundário: fundo oliva claro com texto oliva profundo.
- Ícones de linha fina (traço 1,6), sem preenchimento.

## Logo

Símbolo Ψ (psi) em dourado, dentro de um círculo fino em oliva translúcido, sobre fundo creme:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="112" fill="#F6F2E9"/><circle cx="256" cy="256" r="196" fill="none" stroke="#6B7A4B" stroke-opacity=".35" stroke-width="8"/><g fill="none" stroke="#B08D4F" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"><path d="M256 117v278"/><path d="M155 165v48a101 101 0 0 0 202 0v-48"/><path d="M204 395h104"/></g></svg>
```

Nome da marca: "Psique" em Cormorant Garamond 600, cor oliva profundo, com o subtítulo em Manrope pequeno.

## Bloco pronto para colar (CSS)

```css
:root{
  --bg:#F6F2E9; --surface:#FFFDF8; --line:#E4DCCB;
  --ink:#2F3326; --muted:#73766A;
  --olive:#6B7A4B; --olive-deep:#4F5B36; --olive-soft:#E7EADB;
  --gold:#B08D4F; --gold-soft:#F1E6CF;
  --t0:#7F9461; --t1:#C3A257; --t2:#C2875A; --t3:#A85E57;
  --shadow:0 1px 2px rgba(60,55,30,.05),0 8px 24px rgba(60,55,30,.06);
  --display:"Cormorant Garamond",Georgia,serif;
  --body:"Manrope",system-ui,sans-serif;
  --r:18px;
}
@media (prefers-color-scheme: dark){:root{
  --bg:#1B1D16; --surface:#24271E; --line:#363A2C; --ink:#ECE7D8; --muted:#A6A797;
  --olive:#A4B27C; --olive-deep:#C3CF9C; --olive-soft:#2F3427; --gold:#D3B57A; --gold-soft:#3A3324;
  --t0:#9DB07C; --t1:#D7BA73; --t2:#D79F73; --t3:#D08880;
}}
body{background:var(--bg);color:var(--ink);font-family:var(--body)}
h1,h2,h3{font-family:var(--display);font-weight:600}
```

## Frase para passar a outro projeto (copie e cole no outro chat)

> Use a identidade visual da Psique Ferramentas: fundo creme #F6F2E9, cartões #FFFDF8 com borda #E4DCCB, texto #2F3326 e secundário #73766A, cor principal verde oliva #6B7A4B (escuro #4F5B36, suave #E7EADB), destaque dourado #B08D4F (suave #F1E6CF). Títulos em Cormorant Garamond, textos em Manrope. Cantos arredondados (cartões 18px, botões 14px), sombras leves, visual suave e minimalista, com o símbolo Ψ dourado em círculo oliva como logo.
