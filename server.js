const Koa = require("koa");

const app = new Koa();
app.use((ctx) => {
  ctx.body = "node-koa";
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`listening on ${port}`));
