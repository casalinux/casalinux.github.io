# Debian Home OS 2027 — site oficial

Site React/Vite para `https://casalinux.github.io/`, publicado pelo GitHub Pages e GitHub Actions.

## Editar títulos, textos e links

Use **`CONTEUDO.json`**, na raiz do repositório. Esse arquivo reúne os textos, títulos, informações escritas e links do site, sem misturar com os arquivos de programação. Edite os valores entre aspas pelo GitHub e faça **Commit changes** para publicar.

## Trocar as imagens

Todas as imagens ficam em **`public/imagens/`** e a página usa sempre estes quatro nomes fixos:

- `logo.png` — logo do cabeçalho e rodapé
- `imagem1.png` — imagem de destaque e primeira imagem da galeria
- `imagem2.png` — segunda imagem da galeria
- `imagem3.png` — terceira imagem da galeria

Envie/substitua as imagens nessa pasta usando exatamente esses nomes. A página já está ligada a esses caminhos; não é necessário editar o código nem o `CONTEUDO.json` para trocar as imagens. Prefira arquivos PNG.

## Publicar o projeto

Extraia o ZIP e envie o conteúdo de `casalinux.github.io-master` para a raiz do repositório `casalinux.github.io`, na branch `master`, substituindo os arquivos existentes. Em **Settings → Pages**, mantenha a origem **GitHub Actions**. Depois, edite `CONTEUDO.json` e `public/imagens/` diretamente no GitHub; cada commit dispara a publicação.

Não há página administrativa pública. A antiga URL `?admin=1` abre a página normal.

## Teste local

```bash
pnpm install
pnpm dev
pnpm build
```
