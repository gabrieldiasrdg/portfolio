# Portfólio — Gabriel Dias Rodrigues

Portfólio pessoal desenvolvido com **HTML, CSS, JavaScript e Bootstrap**, com foco em apresentar meu perfil profissional, tecnologias, projetos e experiência.

**[Acessar o portfólio](https://gabrieldiasrdg.github.io/portfolio/)**

## Sobre

O site reúne apresentação pessoal, conhecimentos técnicos, projetos, experiência no Tribunal de Contas da União e informações de contato. Foi desenvolvido para a disciplina de Web 1 e organizado para uso como portfólio profissional.

A interface utiliza tema escuro, layout responsivo e navegação em uma única página.

## Tecnologias utilizadas

| Tecnologia | Aplicação no projeto |
| --- | --- |
| HTML | Estrutura semântica e formulário |
| CSS | Identidade visual e componentes personalizados |
| JavaScript | Menu, navegação, validação e envio do formulário |
| Bootstrap 5.3.3 | Grid responsivo e estrutura da navegação |
| FormSubmit | Encaminhamento das mensagens do formulário por e-mail |

## Funcionalidades

- Layout adaptado para computador e celular.
- Navegação entre seções com indicação da seção ativa.
- Apresentação de tecnologias, projetos, experiência e formação.
- Formulário com validação, envio pela página e feedback de carregamento, sucesso ou erro.
- Links profissionais, cópia do e-mail e suporte à navegação por teclado.

## Executar localmente

Clone o repositório:

```bash
git clone https://github.com/gabrieldiasrdg/portfolio.git
cd portfolio
```

Inicie um servidor local. Com Python instalado:

```bash
python -m http.server 8000
```

Abra **[localhost:8000](http://localhost:8000)**. Outra opção é usar o Live Server do VS Code.

O site não exige instalação de pacotes nem etapa de build. O Bootstrap está incluído no projeto; o formulário e os links externos precisam de internet.

## Organização dos arquivos

```text
portfolio/
├── assets/      # Ícone e arquivos do Bootstrap
├── css/         # Estilos personalizados
├── js/          # Comportamento da página
├── tests/       # Testes do formulário
├── index.html   # Estrutura e conteúdo
└── README.md
```

<details>
<summary><strong>Configuração do formulário e testes</strong></summary>

### Formulário

O envio utiliza o [FormSubmit](https://formsubmit.co/), sem abrir o aplicativo de e-mail do visitante. O serviço exige a confirmação inicial do endereço destinatário para encaminhar as mensagens.

Para alterar o destinatário, edite o atributo `action` do formulário `#contact-form` em `index.html` e ative o novo endereço no serviço. Atualize também os contatos públicos do site, se necessário.

O JavaScript informa o andamento do envio e mantém os campos preenchidos quando não consegue confirmar a operação. O processamento das mensagens depende do serviço externo.

### Testes

Com Node.js instalado:

```bash
node --check js/script.js
node --test tests/contact-form.test.cjs
```

Os testes simulam as respostas do serviço para verificar validação, sucesso, falhas de rede, preservação dos dados e bloqueio de envios duplicados. Não enviam e-mails reais nem confirmam a entrega na caixa de entrada.

</details>

## Autor

**Gabriel Dias Rodrigues** — Sistemas de Informação, IF Goiano · Campus Urutaí.

[GitHub](https://github.com/gabrieldiasrdg) · [LinkedIn](https://www.linkedin.com/in/gabriel-dias-rodrigues-06372a351/) · [Instagram](https://www.instagram.com/gabrieldias_dev/)

---

O projeto utiliza Bootstrap sob licença MIT. O aviso original está em [assets/vendor/LICENSE-Bootstrap.txt](assets/vendor/LICENSE-Bootstrap.txt).
