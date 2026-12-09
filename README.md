# GuaTech — Oficina de Reparação de Equipamentos Informáticos

**Estudante:** Faria Fernando Gua Joaquim  
**Turma:** 2.º Ano — Licenciatura em Informática  
**Instituição:** Universidade Licungo (UniLicungo), Moçambique  
**Disciplina:** Programação de Design Web (PDW)  
**Trabalho:** Exame Normal — Site profissional de oficina de reparação  
**Data:** Dezembro 2026  

---

## Descrição do Site

Website profissional para a **GuaTech**, uma oficina de reparação e manutenção de equipamentos informáticos sediada em Beira, Moçambique. O site apresenta os serviços, a equipa, permite montar orçamentos estimados e contactar a oficina através de um formulário validado.

### Páginas

| Página | Ficheiro | Conteúdo |
|--------|----------|----------|
| Início | `index.html` | Hero, destaques, estatísticas e serviços principais |
| Sobre nós | `sobre.html` | História, valores, formação, tabela de competências |
| Serviços | `servicos.html` | Catálogo de serviços com filtro e orçamento dinâmico |
| Contacto | `contacto.html` | Informações de contacto e formulário completo |

### Estrutura de Ficheiros

```
Gua_Faria_examepdw/
├── index.html
├── sobre.html
├── servicos.html
├── contacto.html
├── README.md
├── css/
│   └── estilo.css
├── js/
│   └── script.js
└── img/
    ├── Logo GuaTech em Ouro e Preto.png
    ├── Oficina GuaTech de Reparacao de Eletronica.png
    ├── WhatsApp_icon.png
    ├── configuracao de wifi ou de internet.png
    ├── desktop.jpeg
    ├── diagnostico.png
    ├── disco ssd ou Hd.jpeg
    ├── garantia de servico.jpeg
    ├── gmail.png
    ├── limpeza.png
    ├── localizacao.jpeg
    ├── localizacao.png
    ├── manutencao.jpeg
    ├── memoria ram.jpeg
    ├── perfil.jpg
    ├── portatil.jpeg
    ├── qualidade_das-pecas.jpg
    ├── recuperacao de arquivos.jpeg
    ├── relogio.png
    ├── remocao de malware.jpeg
    ├── troca de tela.jpeg
    └── win ou linux.jpeg
```

---

## Tecnologias e Requisitos Cumpridos

### HTML
- DOCTYPE, `lang="pt"`, meta charset, meta viewport e title diferente em cada página
- Estrutura semântica: `header`, `nav`, `main`, `footer`, `section`, `article`, `aside`
- Lista (`ul`/`li`)
- Tabela com `thead` e `tbody`
- 3 imagens com atributo `alt`
- Formulário com 6+ campos de tipos diferentes (text, email, tel, select, date, textarea, number, checkbox), cada um com `label`

### CSS (`css/estilo.css`)
- Selectores de classe, de id e pseudo-classe `:hover`
- `margin`, `padding`, `border-radius` e `box-sizing`
- Flexbox e CSS Grid
- Regra `@media` para telemóvel e tablets
- Variáveis CSS (custom properties)

### JavaScript (`js/script.js`)
- **3 tipos de eventos** no mínimo:
  - `click` (menu mobile, filtros, adicionar ao orçamento)
  - `submit` (validação do formulário)
  - `input` / `change` (telefone e select de assunto)
- **Validação do formulário**:
  - Campos obrigatórios
  - Email válido
  - Telefone com exatamente 9 dígitos
  - `preventDefault()` apenas quando existem erros
- **Alteração dinâmica da página**: saudação conforme a hora do dia e ano no footer
- **Funcionalidade do cenário**: orçamento interativo — o utilizador adiciona serviços, vê o total atualizado em tempo real e pode remover itens

---

## Como Visualizar

1. Descarregue ou clone este repositório.
2. Abra o ficheiro `index.html` num navegador moderno (Chrome, Firefox, Edge…).
3. Navegue pelas páginas através do menu.
4. Use o botão 🌙 / ☀️ no header para alternar entre tema escuro e tema claro.
---

## Autor

**Faria Fernando Gua Joaquim**  
Email: fariafernandoguajoaquim@gmail.com  
Telefone/WhatsApp: 868061707  
Beira, Moçambique  

© 2026 GuaTech. Todos os direitos reservados.
