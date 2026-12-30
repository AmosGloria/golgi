import app from "./app.js";

const PORT = Number(process.env.PORT || 5000);

if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
  throw new Error("Invalid PORT configuration");
}

app.listen(PORT, () => {
  console.log(`GOLGI API running on http://localhost:${PORT}`);
});