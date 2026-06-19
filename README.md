# node-koa

Minimal **Koa** server.

- `server.js` calls `app.listen(process.env.PORT || 3000)`.
- `start` script: `node server.js`.

## Expected on deploy
**Koa, `app.listen` → ✅ port regex + start.** Entry/`start` resolves and the
port regex catches the listen port. Should deploy and serve.
