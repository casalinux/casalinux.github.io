# Debian Home OS 2027 — site oficial

Site React/Vite preparado para publicação em `https://casalinux.github.io/` via GitHub Pages e GitHub Actions.

## Publicar no GitHub
1. Extraia o ZIP e envie o conteúdo do diretório `casalinux.github.io-master` para a raiz do repositório `casalinux.github.io` (branch `master`).
2. No GitHub, confirme/substitua os arquivos existentes. O workflow em `.github/workflows/deploy.yml` compila e publica o site automaticamente.
3. Em **Settings → Pages**, mantenha a origem configurada como **GitHub Actions**.

## Administrar o conteúdo sem editar código
1. Abra o site e clique em **Administração** no rodapé, ou acesse `https://casalinux.github.io/?admin=1`.
2. Edite os textos, endereço de download, kernel e ambiente gráfico. Escolha um logo e até três imagens (máximo de 15 MB por imagem).
3. Use **Salvar prévia** para guardar os rascunhos apenas neste navegador. Use **Baixar conteúdo para o GitHub** para exportar as alterações.
4. No repositório, abra `public/site-content.json` e substitua esse arquivo pelo baixado; confirme a alteração (Commit changes). O Pages publica a mudança automaticamente.
5. Use **Importar arquivo** para continuar uma edição com um JSON já exportado. Imagens selecionadas ficam incorporadas ao arquivo JSON.

**Nota:** o GitHub Pages hospeda arquivos estáticos. Por isso, a área administrativa não publica alterações diretamente no repositório nem oferece autenticação. A publicação é feita enviando o arquivo JSON pela interface do GitHub; não coloque senhas ou tokens de acesso no site.

## Desenvolvimento local

```bash
pnpm install
pnpm dev
pnpm build
```
