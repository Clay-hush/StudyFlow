# StudyFlow

Organizador de estudos com autenticação local de demonstração.

## Executar localmente

Requer Node.js 20.19+ (ou 22.12+) e npm. Instale as dependências e inicie o servidor do Vite:

```sh
npm install
npm run dev
```

Abra a URL local apresentada pelo Vite. A rota inicial é o dashboard e `login.html` abre a tela de entrada/cadastro em React.

## Publicar na Vercel

O projeto usa Vite. Configure o comando de build como `npm run build` e a pasta de saída como `dist` (a detecção automática da Vercel também reconhece essa configuração).

## Autenticação

As contas continuam armazenadas no navegador, como no projeto original. Esse modo serve para demonstração e não substitui autenticação de produção com servidor.
