# 🎁 Site Amigo Oculto - Mercearia Azul

Site de sorteio de amigo oculto/secreto para confraternização corporativa.

## 🚀 Deploy no Vercel

### Método 1: Via Interface Web do Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Faça login com GitHub/GitLab/Bitbucket
3. Clique em **"New Project"**
4. Conecte seu repositório ou faça upload dos arquivos
5. Configure:
   - **Framework Preset:** Other
   - **Root Directory:** ./
6. Clique em **"Deploy"**

### Método 2: Via Vercel CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# No diretório do projeto
vercel

# Para produção
vercel --prod
```

## ✅ O que funciona automaticamente no Vercel

- ✅ Links únicos são gerados com o domínio do Vercel automaticamente
- ✅ Sistema de rotas funciona perfeitamente (SPA routing)
- ✅ localStorage funciona normalmente
- ✅ Compartilhamento por WhatsApp funciona
- ✅ Todos os recursos funcionam como esperado

## 📝 Arquivos do Projeto

- `index.html` - Estrutura HTML
- `styles.css` - Estilos da Mercearia Azul
- `app.js` - Lógica JavaScript e algoritmo de sorteio
- `vercel.json` - Configuração do Vercel para SPA routing

## 🎯 Como Usar

1. Acesse o site no Vercel
2. Crie um novo sorteio
3. Adicione participantes
4. Realize o sorteio
5. Compartilhe os links únicos com cada participante
6. Cada pessoa acessa seu link e vê apenas seu resultado

## 🔒 Segurança

- Cada participante recebe um link único com token de segurança
- Ninguém pode ver resultados de outras pessoas
- Algoritmo garante que ninguém se sorteie a si mesmo

## 📱 Responsivo

O site funciona perfeitamente em:
- 📱 Celulares
- 💻 Tablets
- 🖥️ Desktops

---

**Desenvolvido para Mercearia Azul** 🎁

