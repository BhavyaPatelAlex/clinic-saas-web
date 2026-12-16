# clinic-saas-web## Local development

Run npm ci and npm start. Open http://localhost:4200.
Start the API with its https launch profile on port 7100.
Only the development proxy skips certificate validation for localhost.
Production hosting must route /health to the API before the SPA fallback.

Run npm test -- --watch=false and npm run build before committing.
