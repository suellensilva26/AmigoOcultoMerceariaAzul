# 🎁 Como Funciona o Site Amigo Oculto - Mercearia Azul

## 📋 Fluxo Completo do Sistema

### **1. Criação do Sorteio (Organizador)**

1. Acesse o site
2. Clique em **"Criar Novo Sorteio"**
3. Preencha os dados do evento:
   - Nome do evento (obrigatório)
   - Valor mínimo e máximo do presente (opcional)
   - Data do evento (obrigatório)
   - Descrição/dicas do presente (opcional)
4. Clique em **"Próxima Etapa"**

### **2. Adicionar Participantes (Organizador)**

1. Adicione o nome completo de cada participante
2. Clique em **"+ Adicionar"** para cada pessoa
3. **Mínimo de 3 participantes** é necessário
4. Validações automáticas:
   - Não permite nomes duplicados
   - Não permite nomes vazios
5. Clique em **"Revisar e Sortear"**

### **3. Revisão e Confirmação (Organizador)**

1. Revise todas as informações do evento
2. Confira a lista completa de participantes
3. Clique em **"Confirmar e Sortear"**
4. O algoritmo realiza o sorteio automaticamente

### **4. Links de Compartilhamento (Após Sorteio)**

Após o sorteio ser realizado, o sistema gera:

- **Um link único para cada participante**
- Cada link contém um token de segurança
- Apenas o participante com o link correto pode ver seu resultado

**Como compartilhar:**

1. Na página de links, você verá todos os participantes
2. Para cada participante há:
   - Um campo com o link único
   - Botão **"📋 Copiar"** - copia o link
   - Botão **"💬 WhatsApp"** - abre WhatsApp com mensagem pré-formatada
3. **IMPORTANTE:** Envie apenas o link correto para cada pessoa!

### **5. Visualização do Resultado (Participante)**

Quando um participante acessa seu link único:

1. Vê apenas **SEU resultado** (quem ele sorteou)
2. Pode copiar o resultado
3. Pode compartilhar por WhatsApp
4. Pode ver/editar sua **Lista de Desejos**
5. Pode compartilhar o link da sua wishlist

### **6. Lista de Desejos (Wishlist)**

Cada participante pode:

1. Adicionar itens que gostaria de receber
2. Editar ou remover itens
3. Compartilhar o link da sua wishlist
4. A pessoa que sorteou pode ver a lista de desejos

---

## 🔒 Segurança e Privacidade

- ✅ Cada participante vê **APENAS** seu próprio resultado
- ✅ Links únicos com tokens de segurança
- ✅ Ninguém pode ver resultados de outras pessoas
- ✅ Algoritmo garante que ninguém se sorteie a si mesmo
- ✅ Validação rigorosa do sorteio (até 100 tentativas)

---

## 💾 Armazenamento de Dados

- Os dados são salvos no **localStorage** do navegador
- Cada sorteio tem um **ID único (UUID)**
- Múltiplos sorteios podem coexistir
- **Não requer banco de dados** - funciona totalmente offline após o primeiro acesso

---

## 📱 Como Usar com Múltiplas Pessoas

### Cenário: Sorteio com 10 pessoas

1. **Organizador cria o sorteio:**
   - Adiciona os 10 nomes
   - Realiza o sorteio
   - Recebe 10 links únicos

2. **Organizador compartilha os links:**
   - Envia o link correto para cada pessoa (por WhatsApp, email, etc.)
   - Cada pessoa recebe apenas seu próprio link

3. **Cada participante:**
   - Acessa seu link único
   - Vê quem sorteou
   - Adiciona sua lista de desejos
   - Compartilha o link da wishlist com quem o sorteou

---

## 🎯 Exemplo Prático

**Situação:** Amigo Oculto da Mercearia Azul com 5 pessoas

1. João cria o sorteio e adiciona: Maria, Pedro, Ana, Carlos, João
2. João clica em "Sortear"
3. Sistema gera 5 links:
   - Link para Maria: `site.com/?draw=abc123&token=xyz789`
   - Link para Pedro: `site.com/?draw=abc123&token=def456`
   - Link para Ana: `site.com/?draw=abc123&token=ghi012`
   - Link para Carlos: `site.com/?draw=abc123&token=jkl345`
   - Link para João: `site.com/?draw=abc123&token=mno678`

4. João envia cada link para a pessoa correspondente
5. Maria acessa seu link e vê: "Você tirou: Pedro"
6. Maria adiciona sua wishlist: "Livro, Perfume, Fones"
7. Pedro (que sorteou Maria) pode ver a wishlist dela

---

## ⚠️ Importante

- **Não compartilhe todos os links com todos!** Cada pessoa deve receber apenas seu próprio link
- Os links são permanentes - podem ser salvos e acessados depois
- Se alguém perder o link, o organizador pode reenviar
- O sistema funciona mesmo sem internet após o primeiro acesso (dados no localStorage)

---

## 🚀 Próximos Passos

Para usar em produção com múltiplos usuários de diferentes dispositivos, você pode:

1. **Opção 1:** Hospedar o site em um servidor web (Vercel, Netlify, GitHub Pages)
2. **Opção 2:** Adicionar um backend simples para armazenar os dados
3. **Opção 3:** Usar um serviço de banco de dados simples (Firebase, Supabase)

O sistema atual funciona perfeitamente para uso local ou quando todos acessam do mesmo navegador/dispositivo.

