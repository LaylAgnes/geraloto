# 🎯 Geraloto — Gerador Completo de Apostas | Loterias CAIXA

Aplicação web responsiva para geração automática de apostas das principais modalidades das Loterias CAIXA.

🔗 Acesse o projeto:  
https://laylagnes.github.io/geraloto/

---

## 📌 Sobre o Projeto

O **Geraloto** é um gerador inteligente de apostas que permite criar jogos simples ou bolões para diversas loterias oficiais brasileiras.

O sistema adapta automaticamente regras, limites e comportamentos conforme a modalidade escolhida, garantindo que cada aposta respeite as regras oficiais.

O projeto foi desenvolvido com foco em:

- Experiência do usuário
- Responsividade (Mobile First)
- Organização de lógica condicional
- Manipulação de DOM
- Estrutura escalável
- Clareza visual baseada na identidade CAIXA

---

## 🚀 Funcionalidades

✔️ Geração de Aposta Simples  
✔️ Geração de Bolão (múltiplos jogos)  
✔️ Alternância dinâmica entre modos  
✔️ Suporte a múltiplas loterias  
✔️ Validação automática de limites  
✔️ Geração de números únicos sem repetição  
✔️ Trevos automáticos (+Milionária)  
✔️ Time do Coração (Timemania)  
✔️ Mês da Sorte (Dia de Sorte)  
✔️ Super Sete (colunas independentes)  
✔️ Loteca (palpites 1 / X / 2)  
✔️ Botão Surpresinha  
✔️ Copiar resultados para a área de transferência  
✔️ Interface totalmente responsiva  

---

## 🎲 Loterias Suportadas

- Mega-Sena
- Quina
- Lotofácil
- +Milionária
- Dupla Sena
- Lotomania
- Timemania
- Dia de Sorte
- Super Sete
- Loteca

---

## 🧠 Arquitetura e Lógica

O sistema foi estruturado com:

### 🔹 Configuração centralizada das loterias
Objeto `loterias` contendo:

- Mínimo de dezenas
- Máximo de dezenas
- Limite numérico
- Tipo de comportamento
- Nome da modalidade

Isso permite escalabilidade e manutenção simplificada.

---

### 🔹 Geração de números sem repetição

Uso de `Set()` para garantir unicidade:

```javascript
const set = new Set();
while(set.size < qtd) {
  set.add(Math.floor(Math.random() * (max - min + 1)) + min);
}
```
---

### 🔹 Controle Dinâmico de Interface

- Inputs são habilitados/desabilitados conforme tipo da loteria

- Controles extras aparecem apenas quando necessários

- Modo Bolão altera comportamento visual e funcional

---

### 🔹 Organização do Projeto
```
geraloto/
│
├── index.html
├── style.css
└── script.js
```

Separação clara entre:

- Estrutura

- Estilização

- Lógica

---

### 🎨 Design

- Mobile First

- Identidade visual inspirada na CAIXA

- Uso de variáveis CSS

- Media Query a partir de 600px

- Componentização visual por tipo de loteria

- Feedback visual e hierarquia clara

---

###📱 Responsividade

- Layout adaptável para celulares

- Inputs reorganizados dinamicamente no mobile

- Botões empilhados verticalmente

- Ajuste automático para tablets e desktops

---

### 🔐 Aviso Legal

Este projeto é apenas um gerador de combinações numéricas para fins educativos e recreativos.

Não possui vínculo com a CAIXA Econômica Federal ou com as Loterias Oficiais.

---

### 🛠️ Tecnologias Utilizadas

- HTML5

- CSS3 (Mobile First + Variáveis)

- JavaScript Vanilla

- DOM Manipulation

- GitHub Pages (Deploy)

---

### 💡 Aprendizados Aplicados

- Manipulação avançada de DOM

- Estruturação de lógica condicional complexa

- Validação dinâmica de inputs

- Controle de estado (modo simples/bolão)

- Organização modular de código

- Responsividade prática

---

### 👩‍💻 Desenvolvido por

**Layla Agnes**
Desenvolvedora Front-End em evolução constante.

Estudante de tecnologia desde 2025.
Foco em HTML, CSS, JavaScript e construção de interfaces funcionais e elegantes.

🔗 GitHub: https://github.com/LaylAgnes

---

### ⭐ Próximos Passos

- Melhorias visuais

- Animações sutis

- Histórico de apostas geradas

- Exportação em PDF

- Melhorias de acessibilidade

---

Se você gostou do projeto, deixe uma ⭐ no repositório.
