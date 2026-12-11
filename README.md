# A Poética do Adormecimento

**Título da obra (na licença):** A Bela que não esperou.
**Autoria:** Júlia Ancheschi (https://instagram.com/julhassss)
**Ano:** 2026
**Acesso à obra:** https://abelaquenoesperouporumbeijo.oneapp.dev/

## Proposta artística

Obra de literatura digital que relê *A Bela Adormecida* por um lado mais sombrio. Em vez de tratar o sono de cem anos como uma pausa até o beijo do príncipe, a obra pergunta o que aconteceu durante o sono. As telas de carregamento fazem parte da narrativa: a pessoa que lê alterna telas de texto e telas de espera (de 8 a 100 segundos), e em cada espera realiza uma pequena atividade (puxar um fio, escrever uma palavra, contar segundos, respirar, escolher a cor de um sonho, acordar, desenhar). Não há contador de tempo, apenas uma barra de progresso. Ao final, a obra compara o tempo de leitura com os cem anos de sono de Aurora.

## Ferramentas e tecnologias

- HTML, CSS e JavaScript puros (sem etapa de compilação e sem dependências instaláveis).
- [Tailwind CSS](https://tailwindcss.com/) carregado por CDN.
- Fontes do Google Fonts: Open Sans, Roboto Slab, Special Elite, Dancing Script, Playfair Display e Caveat.
- Ferramentas usadas na criação da obra, segundo a autora: Claude (IA, da Anthropic) e OneCompiler. Na etapa final, o Claude incorporou a licença Creative Commons, ajustou os caminhos dos arquivos para o GitHub Pages e montou este pacote. A autora alterou as cores e deixou a obra mais sombria, pedindo mudanças ao que não lhe agradava.

## Organização dos arquivos

```
index.html   página da obra (inclui o selo e a identificação da licença)
script.js    telas, textos, interações e animações
styles.css   animações e efeitos (nuvens, pássaros, flores, ciclo do dia, sopa de letras etc.)
theme.css    cores, fontes, classes de fonte e estilo do rodapé da licença
README.md    este arquivo
```

Não há imagens, áudios ou vídeos: os desenhos são SVG e canvas gerados pelo código.

## Como abrir ou executar

1. Descompacte o ZIP.
2. Abra o `index.html` no navegador (duplo clique). Não é preciso instalar nada.
3. Se preferir um servidor local: na pasta do projeto, rode `python3 -m http.server 8000` e acesse `http://localhost:8000`.

É necessária conexão com a internet (veja "Dependências externas").

## Publicação no GitHub Pages

A obra é um site estático e é compatível com o GitHub Pages. Todos os caminhos são relativos, então funciona também em subpastas.

1. Crie um repositório e envie estes arquivos para a raiz (o `index.html` precisa ficar na raiz).
2. Em **Settings > Pages**, escolha **Deploy from a branch**, selecione `main` e a pasta `/ (root)`.
3. Após alguns minutos, a obra ficará em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.
4. Depois de publicar, atualize o link da obra na licença (no rodapé do `index.html`) e neste README.

## Dependências externas e limitações

- **Tailwind CSS** (`cdn.tailwindcss.com`): sem ele a obra perde grande parte do layout. O navegador pode mostrar um aviso de console dizendo que a CDN não é recomendada para produção; isso não impede o funcionamento.
- **Google Fonts**: sem conexão, o navegador usa fontes padrão e o visual muda.
- **Ícones da licença** (`mirrors.creativecommons.org`): se não carregarem, o texto da licença continua visível.
- **Plataforma de origem (oneapp.dev)**: a obra foi criada e publicada nessa plataforma. O código usa as classes `font-heading` e `font-body`, que não existem no Tailwind por padrão; elas foram definidas no `theme.css` para a obra funcionar fora da plataforma. Não há chaves, senhas ou serviços de back-end.
- O tempo de espera das telas de carregamento é intencional e longo (a mais longa tem 100 segundos). O botão "Continuar" só é liberado ao final de cada espera.
- O desenho feito pela pessoa e as palavras digitadas não são salvos; ficam apenas na memória do navegador durante a leitura.

## Créditos de terceiros

- Tailwind CSS, licença MIT.
- Fontes do Google Fonts, sob licenças abertas (SIL OFL ou Apache 2.0, conforme a fonte).
- Ícones da licença Creative Commons, de creativecommons.org.
- A história parte do conto tradicional *A Bela Adormecida*, em domínio público (versões de Giambattista Basile, 1634, Charles Perrault, 1697, e irmãos Grimm, 1812, citadas nas curiosidades da obra). O texto desta releitura é de autoria do projeto.

## Licença

[A Bela que não esperou.](https://abelaquenoesperouporumbeijo.oneapp.dev/) © 2026 por [Júlia Ancheschi](https://instagram.com/julhassss) está licenciado sob [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

Para visualizar uma cópia desta licença, visite https://creativecommons.org/licenses/by-sa/4.0/
