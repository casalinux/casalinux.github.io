# Publicar no GitHub Pages

Este projeto está preparado para o repositório `casalinux.github.io`, publicado em `https://casalinux.github.io/`.

## Enviar os arquivos

1. Extraia o ZIP e envie o conteúdo da pasta `casalinux.github.io-master` para a raiz do repositório existente, na branch `master`.
2. Confirme a substituição dos arquivos no GitHub e faça o commit.
3. Em **Settings → Pages**, mantenha **GitHub Actions** como origem. O workflow `.github/workflows/deploy.yml` compila e publica o site após cada envio à branch `master`.

## Atualizar textos e imagens pela administração

1. Acesse `https://casalinux.github.io/?admin=1` (ou escolha **Administração** no rodapé do site).
2. Edite os textos, o link de download, as versões e selecione um logo e até três imagens.
3. Clique em **Salvar prévia** para testar no próprio navegador; o botão **Ver prévia** abre a visualização.
4. Clique em **Baixar conteúdo para o GitHub**. No repositório, substitua `public/site-content.json` pelo arquivo baixado e confirme a alteração.
5. O GitHub Actions fará a publicação. Você também pode importar um JSON anteriormente exportado para continuar a edição.

O painel é visual, mas o GitHub Pages é um serviço estático: para proteger o repositório, a publicação não é automática a partir do site. É necessário enviar o JSON pelo GitHub. As imagens ficam incorporadas no arquivo JSON; limite de 15 MB para cada arquivo selecionado.

## Teste local

Requer Node.js e pnpm:

```bash
pnpm install
pnpm dev
pnpm build
```
