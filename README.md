<div align="center">

# Gabriel Dias Rodrigues

**Portfólio profissional · Desenvolvimento web, sistemas, automação e IA**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![Bootstrap](https://img.shields.io/badge/Bootstrap_5-7952B3?style=flat&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)

[**Acessar portfólio**](https://gabrieldiasrdg.github.io/portfolio/) · [LinkedIn](https://www.linkedin.com/in/gabriel-dias-rodrigues-06372a351/) · [E-mail](mailto:gabrieldiasrodrigues04@gmail.com)

</div>

## Sobre o projeto

Portfólio pessoal desenvolvido com HTML, CSS, JavaScript e Bootstrap para apresentar perfil profissional, tecnologias, projetos, experiência e contatos. O layout utiliza tema escuro, identidade própria e adaptação para diferentes tamanhos de tela.

## Funcionalidades

- Navegação entre seções, com destaque da seção ativa.
- Menu responsivo com suporte ao teclado.
- Apresentação das tecnologias e do projeto do portfólio.
- Formulário com nome, e-mail, telefone opcional e descrição do projeto.
- Envio de mensagens por formulário, sem abrir o aplicativo de e-mail.
- Estados de carregamento, confirmação e erro no envio.
- Links profissionais e botão para copiar o endereço de e-mail.
- Respeito à preferência de redução de movimento.

## Tecnologias

| Tecnologia | Uso |
| --- | --- |
| HTML5 | Estrutura semântica, conteúdo e formulário |
| CSS3 | Identidade visual, componentes e ajustes responsivos |
| JavaScript | Navegação, validação, área de transferência e envio assíncrono |
| Bootstrap 5.3.3 | Grade responsiva e estrutura da navegação |
| FormSubmit | Serviço externo de recebimento e encaminhamento dos formulários |

O Bootstrap está incluído localmente. O envio do formulário e os links externos precisam de internet.

## Executar localmente

Clone o repositório:

```bash
git clone https://github.com/gabrieldiasrdg/portfolio.git
cd portfolio
```

Use um servidor HTTP local. Com Python instalado:

```bash
python -m http.server 8000
```

Abra [http://localhost:8000](http://localhost:8000). Também é possível usar o Live Server do VS Code.

Não há dependências de Node.js nem etapa de build. Abrir o HTML diretamente permite visualizar a página, mas o formulário deve ser testado por HTTP ou HTTPS.

## Estrutura

```text
portfolio/
├── assets/
│   ├── favicon.svg
│   └── vendor/
│       ├── bootstrap.min.css
│       └── LICENSE-Bootstrap.txt
├── css/
│   └── style.css
├── js/
│   └── script.js
├── tests/
│   └── contact-form.test.cjs
├── .gitattributes
├── .gitignore
├── .nojekyll
├── index.html
└── README.md
```

## Formulário de contato

O formulário envia uma requisição POST ao [FormSubmit](https://formsubmit.co/) e apresenta a resposta na própria página. O e-mail do visitante é utilizado como endereço de resposta pelo serviço.

**Ativação inicial:** no primeiro envio, o FormSubmit pode solicitar a confirmação do endereço destinatário. Abra o e-mail recebido em `gabrieldiasrodrigues04@gmail.com` e confirme o formulário. Confira também a pasta de spam. O código publicado não substitui essa verificação de propriedade do endereço.

Para mudar o destinatário, altere o atributo `action` do formulário em `index.html`; o JavaScript utiliza esse endereço para montar o endpoint AJAX. O novo endereço também precisa de ativação. Atualize os links públicos de contato caso necessário.

O site não mantém um banco de dados próprio. O processamento e o encaminhamento das mensagens dependem do serviço externo. Erros de rede mantêm os campos preenchidos para permitir uma nova tentativa; o botão é bloqueado durante o envio.

## Validação

Com Node.js instalado, execute os testes do formulário:

```bash
node --check js/script.js
node --test tests/contact-form.test.cjs
```

Os testes usam respostas simuladas para verificar sucesso, erro de rede, preservação dos dados, validação, antispam e bloqueio de envios duplicados. Eles não enviam e-mails reais.

## Personalização

- **Conteúdo e projetos:** `index.html`.
- **Cores e aparência:** variáveis no início de `css/style.css`.
- **Contatos e comportamento:** `js/script.js`.
- **Destinatário do formulário:** atributo `action` de `#contact-form`.

## Publicação

Site estático compatível com GitHub Pages. A publicação utiliza a raiz da branch `main`; `.nojekyll` evita o processamento por Jekyll.

## Autor

**Gabriel Dias Rodrigues** — Sistemas de Informação, IF Goiano · Campus Urutaí.

[GitHub](https://github.com/gabrieldiasrdg) · [LinkedIn](https://www.linkedin.com/in/gabriel-dias-rodrigues-06372a351/) · [Instagram](https://www.instagram.com/gabrieldias_dev/)

## Dependências e licenças

Bootstrap 5.3.3 é distribuído sob a licença MIT, preservada em `assets/vendor/LICENSE-Bootstrap.txt`. O código autoral deste projeto não recebeu uma licença de redistribuição adicional.
