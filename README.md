# Alves Construção Civil

Site estático em React, TypeScript e Vite. Os pedidos de contato montam uma mensagem e abrem o WhatsApp; o visitante revisa e decide se deseja enviá-la. Nenhuma mensagem é enviada automaticamente.

## Executar localmente

Requer Node.js 18 ou superior.

```bash
npm install
npm run dev
```

## Gerar a versão de produção

```bash
npm run build
npm run preview
```

O build estático é gerado em `dist/`.

## Atualizar informações da empresa

Edite `src/config.ts`:

- `whatsappNumber` e `whatsappDisplay`: número internacional usado nos links e formato exibido ao visitante.
- `whatsappMessage`: mensagem padrão de todos os contatos pelo WhatsApp. O formulário acrescenta os campos preenchidos logo após essa mensagem, com quebras de linha.
- `services`: edite os exemplos de áreas de serviço para refletir somente os serviços confirmados pela empresa.
- `works`: fotos da seção Obras, com categoria e descrição opcional.
- `projects`: imagens da seção Projetos, com categoria e descrição opcional. Os filtros e detalhes aparecem a partir desses dados. Use `imageFit: 'contain'` para mostrar plantas sem recortar.
- `beforeAfter`: informe duas fotos reais do mesmo ambiente para habilitar o comparador.
- `business`: endereço, horário, região atendida e perfis sociais ficam ocultos quando vazios.
O título e a descrição para compartilhamento estão em `index.html`; o ícone da aba está em `favicon.svg`. O logo original permanece em `public/images/alves-construcao-civil-logo.png`. O símbolo foi extraído para `public/images/alves-simbolo.png`, com transparência e sem deformação; cabeçalho e rodapé combinam esse símbolo com texto HTML. Caminho e textos da marca ficam em `brandVisual`, em `src/config.ts`, e as cores em `src/theme.css`.

## Contato por e-mail

O rodapÃ© mostra o e-mail e o Instagram definidos em `business`, em `src/config.ts`. O formulÃ¡rio cria uma mensagem `mailto:` e abre o aplicativo de e-mail configurado no dispositivo; o visitante revisa e envia por lÃ¡.

## Cena e movimento

A cena arquitetônica vetorial está em `src/components/ArchitecturalScene.tsx`. É um conceito visual, independente do portfólio. Ela desenha a estrutura, revela os volumes e percorre a fachada com luz uma única vez. Para substituí-la por uma imagem autorizada, preencha `heroVisual.image`, `imageAlt` e `caption` em `src/config.ts`. Se a imagem falhar, a cena vetorial continua disponível.

O fundo global está em `src/components/AmbientBackground.tsx`; animações e camadas decorativas ficam em `src/atmosphere.css`. A preferência `prefers-reduced-motion` desativa o movimento automaticamente e mostra a fachada completa. Movimentos pausam quando a aba fica oculta. Não há controle de pausa na interface.

## Conteúdo e imagens

A seção Obras usa `Obras1.jpg`, `Obras2.jpg`, `Obras3.jpeg`, `Obras4.jpeg`, `Obras6.jpeg`, `Obras7.jpeg` e `Obras8.jpeg`. A seção Projetos usa `Casa.png`, `Casa2.png`, `Planta.png`, `Projeto.jpeg` e `Projeto2.jpeg`. Os arquivos ficam em `public/images/`; preserve letras maiúsculas e extensões ao atualizar os caminhos na configuração. As imagens podem ser abertas em detalhe, incluindo a planta completa. Os serviços atuais devem ser confirmados ou ajustados com a Alves antes da publicação.

Os cards de Projetos carregam versões JPEG leves em `public/images/previews/`, definidas por `previewSrc`. Os detalhes usam os PNGs originais. Ao substituir uma imagem, atualize a prévia correspondente ou remova `previewSrc` para usar o original também no card.
