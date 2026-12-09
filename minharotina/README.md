# MinhaRotinaReact

## Testes E2E

Os testes E2E usam Playwright e iniciam o servidor Vite automaticamente:

```sh
npm install
npx playwright install chromium
npm run test:e2e
```

Os testes cobrem os títulos da página, o contador de likes e os links dos perfis. Para abrir o relatório HTML gerado após a execução:

```sh
npx playwright show-report
```
