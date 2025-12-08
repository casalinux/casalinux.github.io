# Casa Linux - Site Oficial

![Casa Linux Logo](src/assets/Casa_Linux_1.0.png)

## 🇧🇷 Sobre o Casa Linux

Casa Linux é uma remasterização brasileira que evoluiu para um **Debian Híbrido** (Stable, Testing e Sid), oferecendo a pureza e a estabilidade do Debian com a vanguarda das versões mais recentes. Com configurações de segurança aprimoradas para atualizações seguras e um foco renovado na experiência do usuário, o Casa Linux entrega um sistema operacional robusto, intuitivo e desenvolvido com carinho para a comunidade brasileira.

## 🌟 Características

- **GNOME Integrado**: Experiência de desktop moderna e intuitiva
- **Debian Puro**: Baseado na pureza e estabilidade do Debian
- **Segurança Aprimorada**: Configurações de segurança para atualizações seguras
- **Configuração Fácil**: Setup simplificado para iniciantes e usuários avançados
- **Híbrido (Stable, Testing, Sid)**: Acesso a estabilidade e inovação

## 🎨 Design e Cores

O site utiliza as cores oficiais do Debian e elementos visuais do GNOME para refletir a identidade visual da distribuição:

- **Cor Primária**: Vermelho Debian (#d70a53) - Representa a identidade visual do Debian
- **Cores Secundárias**: Tons de cinza escuro (slate) - Inspirados no design do GNOME
- **Paleta Neutra**: Fundo escuro com acentos vermelhos para melhor legibilidade

## 🚀 Tecnologias Utilizadas

Este site foi desenvolvido com:

- **React** - Biblioteca JavaScript para interfaces
- **Vite** - Build tool moderna e rápida
- **Tailwind CSS** - Framework CSS utilitário
- **Lucide React** - Ícones modernos
- **Shadcn/ui** - Componentes de UI
- **Tailwind CSS v4** - Com suporte a cores customizadas

## 📦 Instalação e Desenvolvimento

### Pré-requisitos

- Node.js (versão 18 ou superior)
- pnpm (recomendado) ou npm

### Executando localmente

```bash
# Clone o repositório
git clone https://github.com/casalinux/casalinux.github.io.git

# Entre no diretório
cd casalinux.github.io

# Instale as dependências
pnpm install

# Execute o servidor de desenvolvimento
pnpm run dev
```

O site estará disponível em `http://localhost:5173`

## 🏗️ Build para Produção

```bash
# Gere os arquivos de produção
pnpm run build

# Visualize o build localmente
pnpm run preview
```

## 📁 Estrutura do Projeto

```
casalinux.github.io/
├── public/                 # Arquivos públicos
├── src/
│   ├── assets/            # Imagens e recursos
│   ├── components/        # Componentes React
│   │   └── ui/           # Componentes de UI
│   ├── App.jsx           # Componente principal
│   ├── App.css           # Estilos principais (Tailwind CSS)
│   ├── index.css         # Estilos globais
│   └── main.jsx          # Ponto de entrada
├── index.html            # Template HTML
├── package.json          # Dependências e scripts
├── vite.config.js        # Configuração do Vite
└── README.md             # Este arquivo
```

## 🌐 Deploy

### GitHub Pages

1. Configure o GitHub Pages nas configurações do repositório
2. Execute o build: `pnpm run build`
3. Faça deploy da pasta `dist/`

### Netlify

1. Conecte seu repositório ao Netlify
2. Configure o comando de build: `pnpm run build`
3. Configure o diretório de publicação: `dist`

### Vercel

1. Conecte seu repositório ao Vercel
2. O deploy será automático a cada push

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 🤝 Contribuindo

Contribuições são sempre bem-vindas! Para contribuir:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📞 Contato

- Website: [Casa Linux](https://casalinux.github.io)
- Blog: [Casa Linux Blog](https://casalinuxos.blogspot.com/)
- Download: [Google Drive](https://drive.google.com/drive/folders/1TGjBe_jMx4FmhoJRDxMIaRISrmdm1YLL?usp=sharing)
- YouTube: [@CasaLinux](https://www.youtube.com/@CasaLinux)
- Email: casalinuxos@gmail.com

---

Feito com ❤️ para a comunidade brasileira | Inspirado pela pureza e estabilidade do Debian | Integrado com GNOME

