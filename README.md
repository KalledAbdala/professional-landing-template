# Landing page — Felix Lamarca

Landing page responsiva para um celebrante de casamentos, construída com React e Vite. O projeto foi organizado como um modelo que pode ser adaptado para outros profissionais: o conteúdo e os contatos ficam em `src/data/client.js`, separado da estrutura visual.

## Rodar no computador

Requer Node.js e npm instalados.

```bash
npm install
npm run dev
```

O terminal mostrará o endereço local para abrir no navegador. Para gerar os arquivos de publicação, use `npm run build`; para visualizar a versão gerada localmente, use `npm run preview`.

## Personalizar para outro cliente

1. Abra `src/data/client.js` e atualize nome, profissão, textos, menu, serviços, depoimentos e links. Cada depoimento pode ter `sourceUrl` e `sourceLabel` para levar à publicação original; use `isSummary: true` quando o texto for uma síntese, em vez de uma citação literal.
2. Coloque as fotos do cliente em `src/assets/` e importe-as no começo de `client.js`. Atualize `hero.slides` para configurar as imagens do carrossel (descrição `alt`, legenda e enquadramento). Nome, profissão e `hero.identityPhrase` aparecem sobre as fotos; `hero.autoplayIntervalMs` controla o intervalo de troca em milissegundos (5000 = 5 segundos). Atualize `images.profile` para a foto do cabeçalho e `gallery.photos` para a galeria. Reels públicos podem ser adicionados a `gallery.videos` usando seus códigos de publicação do Instagram.
3. Preencha `contact.whatsappUrl` com o link completo no formato `https://wa.me/55DDDNUMERO` ou `contact.email` com um endereço real. Sem esses dados, o botão de contato não leva a uma conversa válida.
4. Atualize `footer.instagramUrl` e confira todos os links e textos antes de publicar. Os Reels incorporados carregam conteúdo diretamente do Instagram e dependem de conexão com a internet.

Os componentes e a identidade visual estão em `src/App.jsx` e `src/styles/global.css`. A configuração de conteúdo é o primeiro lugar para editar; mexa nos componentes quando quiser alterar a estrutura e no CSS quando quiser alterar o visual.

## Estrutura

```text
src/
  assets/       Fotos e outros arquivos visuais
  components/   Componentes reutilizáveis (expansão futura)
  data/         Conteúdo editável por cliente
  styles/       Estilos globais e responsivos
  App.jsx       Seções e montagem da página
  main.jsx      Inicialização do React
```

## Comandos

- `npm run dev` — ambiente local com atualização automática.
- `npm run build` — gera a pasta `dist/` para publicação.
- `npm run preview` — abre a versão gerada localmente.
- `npm run lint` — verifica padrões e problemas comuns de JavaScript.

## Antes de publicar

- Substitua qualquer texto demonstrativo pelos dados confirmados do cliente.
- Use apenas fotos e depoimentos com autorização de uso. Não publique relatos ilustrativos como se fossem avaliações reais.
- Configure o contato, redes sociais, título e descrição da página.
- Nunca coloque senhas, tokens ou chaves privadas no frontend. Tudo que estiver no site pode ser visto por seus visitantes.
- Se adicionar formulário, login ou dados pessoais, conecte a um serviço de backend seguro e valide os dados no servidor; não guarde segredos no código React.
