# Mundo das Patas — Petshop

Site demonstrativo desenvolvido para a **Fase 2 de Fundamentos de Sistemas Web — PUCRS**, como evolução do catálogo da Fase 1.

**Estudante:** Gustavo da Silveira Costa

**Repositório:** [Gc0ssta/petshop-mundo-das-patas](https://github.com/Gc0ssta/petshop-mundo-das-patas)

## Objetivo

Apresentar produtos e serviços para pets em uma interface responsiva e permitir a simulação de um cadastro e agendamento no navegador.

## Páginas e funcionalidades

- **Início:** apresentação do petshop, carrossel de imagens com controles manuais, teclado e toque, e atalhos para o catálogo e os serviços.
- **Produtos:** seis produtos com imagens, descrições e preços, divididos em acessórios, rações não perecíveis e higiene e limpeza.
- **Serviços:** banho e banho e tosa, com ou sem tele-busca, preservando as quatro modalidades e valores da Fase 1.
- **Agendamento:** formulário com dados do cliente e do pet, seleção de serviço, transporte, data e horário, resumo de preço e confirmação demonstrativa.
- **Em todas as páginas:** menus responsivos, rodapé com autoria e contato demonstrativo e relógio atualizado automaticamente a cada segundo, no horário do dispositivo.

## Agendamento demonstrativo

O formulário valida campos obrigatórios, formato de e-mail, CPF com dígitos verificadores, telefone brasileiro com DDD, idade entre 0 e 99 anos e data e horário futuros. A verificação de CPF é matemática e não consulta cadastros oficiais.

Os campos usam labels, agrupamentos com legendas e mensagens de erro associadas. O resumo de erros permite acessar os campos por teclado. A confirmação recebe foco e apresenta serviço, transporte, data, horário e valor.

Use dados fictícios. **Não há envio, reserva real ou armazenamento de dados pessoais.** O formulário é limpo ao concluir a simulação ou sair da página; não usa cookies, localStorage, sessionStorage ou banco de dados. Sem JavaScript, os campos permanecem desabilitados.

## Tecnologias e acessibilidade

HTML5, CSS3, JavaScript e **Bootstrap 5.3.8**, incluído localmente com sua [licença MIT](vendor/bootstrap/LICENSE). Não há dependências de instalação ou etapa de compilação.

A interface usa estrutura semântica, textos alternativos nas imagens, link para pular ao conteúdo, foco visível, navegação por teclado, contraste de texto e adaptação a telas menores. O carrossel não avança automaticamente, e as transições respeitam a preferência por movimento reduzido.

## Como abrir localmente

1. Baixe ou clone o repositório.
2. Abra `index.html` no navegador.
3. Use os menus para explorar as páginas e acessar Agendamento.

Mantenha a estrutura de pastas. As imagens, o CSS e o JavaScript, incluindo Bootstrap, são locais: o site funciona sem conexão e não precisa de servidor para ser aberto.

## Estrutura essencial

```text
petshop-mundo-das-patas/
├── index.html
├── produtos.html
├── servicos.html
├── agendamento.html
├── css/
│   └── style.css
├── js/
│   ├── site.js
│   ├── validacao.js
│   └── agendamento.js
├── vendor/bootstrap/
│   ├── bootstrap.min.css
│   ├── bootstrap.bundle.min.js
│   └── LICENSE
├── imagens/              (seis PNGs e ORIGEM.md)
├── README.md
└── .gitignore
```

Os nomes, descrições, preços e imagens dos produtos foram preservados. As imagens são ilustrações demonstrativas geradas com auxílio de IA; veja o [registro de origem](imagens/ORIGEM.md).
