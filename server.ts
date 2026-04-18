import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import bcrypt from "bcryptjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory mock database (will be replaced by Firebase if available)
  const users: any[] = [];

  const validarNumero = (phone: string) => {
    // Mozambique phone format: 9 digits starting with 8x, or 12 digits starting with 2588x
    const mzRegex = /^(258)?8[24567]\d{7}$/;
    return mzRegex.test(phone.replace(/\D/g, ''));
  };

  // User registration endpoint
  app.post("/api/user/register", async (req: any, res: any) => {
    const { name, phone, password, inviteCode } = req.body;

    if (!validarNumero(phone)) {
      return res.status(400).send("Número de Moçambique inválido (deve começar com 8x)");
    }

    if (!inviteCode || inviteCode.length < 4) {
      return res.status(400).send("Código de convite inválido ou obrigatório");
    }

    try {
      const hash = await bcrypt.hash(password, 10);
      
      const phoneClean = phone.replace(/\D/g, '');
      if (users.find(u => u.phone === phoneClean)) {
        return res.status(400).send("Número já cadastrado");
      }

      const user = {
        id: Date.now().toString(),
        name,
        phone: phoneClean,
        password: hash,
        inviteCode,
        role: "user"
      };

      users.push(user);
      console.log(`User registered: ${name} (${phoneClean}) with invite code: ${inviteCode}`);
      
      res.send("Usuário de Moçambique criado com sucesso!");
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).send("Erro interno ao criar usuário");
    }
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
