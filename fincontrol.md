# FinControl — Controle Financeiro Pessoal

## O que é
Aplicação web em HTML/CSS/JS puro (arquivo único `index.html`), sem servidor, sem instalação.
Todos os dados são salvos no `localStorage` do navegador.
Desenvolvida para uso do Rafael e esposa.

---

## Acesso
- **Local:** Abrir `index.html` direto no navegador
- **Online:** https://snazzy-sundae-2047af.netlify.app
- **Código fonte:** `C:\Users\RI-BH-PC-137\Desktop\CLAUDE\Controle Financeiro e de Gastos\`

---

## Estrutura do Projeto
```
Controle Financeiro e de Gastos/
├── index.html          ← aplicação completa
├── manifest.json       ← configuração PWA
├── service-worker.js   ← cache offline PWA
├── icon-192.png        ← ícone do app
├── icon-512.png        ← ícone do app
├── fincontrol.md       ← este arquivo
└── gerar-icones.html   ← gerador de ícones (pode deletar)
```

---

## Funcionalidades Implementadas

### 📊 Dashboard
- Filtro por mês no topo
- 3 cards: Total Entradas / Total Gastos / Saldo do período
- 4 cards por forma de pagamento: Crédito, Débito, Pix, Dinheiro
- 3 cards: Financiamento / Consórcio / Investimentos
- 3 gráficos: Por Categoria (rosca) / Por Forma de Pagamento (rosca) / Por Mês (barras)
- Top Categorias com barra de progresso
- Últimos 8 lançamentos

### 📋 Lançamentos
- Abas por forma de pagamento: Todos / Entradas / Crédito / Débito / Pix / Dinheiro
- Abas por mês em ordem cronológica
- Filtros: busca por texto, categoria, pagamento, ordenação
- Importação CSV e PDF
- Adição e edição manual de transações
- Exclusão individual e em massa
- Tipo: Gasto ou Entrada

### 🏷️ Categorias
- 13 categorias padrão
- Categorias personalizadas (nome, emoji, cor)
- Editar e excluir

### 🚗 Financiamento Veicular
- Controle de parcelas, progresso, saldo devedor, previsão de quitação

### 🏠 Consórcio Imobiliário
- Acompanhamento + registro de assembleias

### 📈 Investimentos
- Cadastro de ativos (Renda Fixa, Ações, FIIs, Cripto, Tesouro, etc.)
- Patrimônio total, rendimento, % de rentabilidade, gráfico de distribuição

### 🎯 Metas Financeiras
- Metas com prazo, barra de progresso, atualização inline

### 🔁 Lançamentos Recorrentes
- Cadastro de contas fixas (Netflix, aluguel, salário, etc.)
- Geração automática no mês atual ao abrir o app
- Controle: ativar / pausar / editar / excluir

### 💾 Backup / Importar
- Exportar todos os dados como arquivo `.json`
- Importar backup em qualquer navegador
- Botões no menu lateral em "Suporte"

### 🔄 Sincronizar (Firebase — parcialmente implementado)
- Botão existe no menu mas Firebase não está integrado corretamente
- Projeto Firebase criado: `fincontrol-72c66`
- Firestore criado com regras abertas
- **Pendente:** integração funcionando no celular

---

## Menu Lateral
```
PRINCIPAL
📊 Dashboard
📋 Lançamentos

OUTROS
🚗 Financiamento
🏠 Consórcio
📈 Investimentos
🎯 Metas
🏷️ Categorias
🔁 Recorrentes

SUPORTE
🔄 Sincronizar  ← Firebase (não funciona ainda)
💾 Backup
📂 Importar
```

---

## Problemas Conhecidos
- **Celular:** localStorage não persiste após fechar o app/navegador
- **Firebase:** integração não funcionou — dados chegam ao Firestore mas não carregam no celular
- **PWA no celular:** service worker pode estar causando conflito com localStorage
- **PDF parser Itaú:** ~60% de precisão, Nubank/XP não testados

---

## Firebase (configurado mas não integrado)
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyD9RM83a0pjGsC6F1WiVlpb-dXtDMEsgDA",
  authDomain: "fincontrol-72c66.firebaseapp.com",
  projectId: "fincontrol-72c66",
  storageBucket: "fincontrol-72c66.firebasestorage.app",
  messagingSenderId: "576075198351",
  appId: "1:576075198351:web:5595edca2fb724e741e5fa"
};
```
- Coleção: `fincontrol` / Documento: `rafael`
- Regras: leitura e escrita abertas (`if true`)

---

## Dependências CDN
```html
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
```

---

## Dados Salvos (localStorage key: `finctrl`)
```json
{
  "transacoes": [],
  "categorias": [],
  "financiamento": {},
  "consorcio": {},
  "assembleias": [],
  "investimentos": [],
  "metas": [],
  "recorrentes": []
}
```

### Estrutura de uma transação
```json
{
  "id": 1234567890,
  "data": "2026-04-15",
  "descricao": "Supermercado Extra",
  "valor": 123.45,
  "categoria": "mercado",
  "mes": "2026-04",
  "parcela": "2/12",
  "pagamento": "credito",
  "tipo": "gasto",
  "obs": "",
  "recorrenteId": null
}
```

---

## Planos Futuros
1. **Firebase** — sincronização automática entre dispositivos *(iniciado, não concluído)*
2. **PWA funcional no celular** — resolver bug do localStorage no mobile
3. **Perfis** — separar gastos do Rafael e da esposa
4. **Orçamento por categoria** — limites mensais com alertas
5. **Notificações** — lembrete de contas a vencer
6. **Parser PDF Nubank/XP** — não testados ainda

---

## Observações Técnicas
- `goTo(page)` — navega entre páginas com `requestAnimationFrame` para gráficos
- `save()` / `load()` — persistência no localStorage
- `renderDashboard()` — usa `setTimeout(100)` para renderizar gráficos
- `gerarRecorrentes()` — chamado no `load()`, gera transações do mês atual
- `exportarBackup()` / `importarBackup()` — sistema de backup JSON
- `sincronizarFirebase()` — botão existe mas Firebase não integrado
- Gráficos: Chart.js com fallback CDN
- PWA: manifest.json + service-worker.js (cache v3)
