const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const morgan = require("morgan");
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const SECRET = "dev-secret-key"; // CHANGE in prod

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(morgan("dev"));
import cors from "cors";
// ...
const app = express();
app.use(cors({
  origin: process.env.FRONTEND_URL || "*"   // in prod set FRONTEND_URL to your Vercel URL
}));
app.use(express.json());


// Simple API logger middleware (writes to ApiLog table)
async function apiLogger(req, res, next) {
  res.on("finish", async () => {
    try {
      const user = req.user || {};
      await prisma.apiLog.create({
        data: {
          userId: user.id || null,
          username: user.username || null,
          endpoint: req.originalUrl,
          action: req.method,
          payload: JSON.stringify(req.body || {}),
        },
      });
    } catch (err) {
      console.error("Log error", err);
    }
  });
  next();
}
app.use(apiLogger);

// Auth helpers
function signToken(user) {
  return jwt.sign({ id: user.id, username: user.username, role: user.role, baseId: user.baseId }, SECRET, { expiresIn: "8h" });
}
function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).send({ error: "Missing auth" });
  const token = auth.split(" ")[1];
  try {
    const payload = jwt.verify(token, SECRET);
    req.user = payload;
    next();
  } catch (e) {
    res.status(401).send({ error: "Invalid token" });
  }
}
function requireRoles(...roles) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).send({ error: "Unauthorized" });
    if (!roles.includes(req.user.role)) return res.status(403).send({ error: "Forbidden" });
    next();
  };
}

// Public: seed admin/login/signup convenience endpoints
app.post("/signup", async (req, res) => {
  const { username, password, role, baseId } = req.body;
  const hashed = await bcrypt.hash(password, 8);
  const user = await prisma.user.create({ data: { username, password: hashed, role, baseId }});
  res.json({ user: { id: user.id, username: user.username, role: user.role }});
});
app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await prisma.user.findUnique({ where: { username }});
  if (!user) return res.status(401).send({ error: "Invalid credentials" });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).send({ error: "Invalid credentials" });
  const token = signToken(user);
  res.json({ token, user: { id: user.id, username: user.username, role: user.role, baseId: user.baseId }});
});

// Protected endpoints
app.get("/bases", authMiddleware, async (req, res) => {
  const bases = await prisma.base.findMany();
  res.json(bases);
});

app.post("/bases", authMiddleware, requireRoles("admin"), async (req, res) => {
  const { name } = req.body;
  const b = await prisma.base.create({ data: { name }});
  res.json(b);
});

// Purchases: only admin or logistics or base commander for their base
app.post("/purchases", authMiddleware, requireRoles("admin","logistics","commander"), async (req, res) => {
  const { baseId, assetName, assetType, quantity } = req.body;
  // if commander, ensure base matches
  if (req.user.role === "commander" && req.user.baseId !== baseId) return res.status(403).send({ error: "Commander can only manage own base" });

  // create purchase
  await prisma.purchase.create({
    data: { baseId, assetName, assetType, quantity, createdBy: req.user.id }
  });

  // update asset quantity
  const asset = await prisma.asset.findFirst({ where: { baseId, name: assetName }});
  if (asset) {
    await prisma.asset.update({ where: { id: asset.id }, data: { quantity: asset.quantity + quantity }});
  } else {
    await prisma.asset.create({ data: { name: assetName, type: assetType, quantity, baseId }});
  }

  res.json({ success: true });
});

app.get("/purchases", authMiddleware, async (req, res) => {
  // query params: baseId, assetType, from, to
  const { baseId, assetType } = req.query;
  const where = {};
  if (baseId) where.baseId = parseInt(baseId);
  if (assetType) where.assetType = assetType;
  const purchases = await prisma.purchase.findMany({ where, orderBy: { createdAt: "desc" }});
  res.json(purchases);
});

// Transfers
app.post("/transfers", authMiddleware, requireRoles("admin","logistics","commander"), async (req, res) => {
  const { fromBaseId, toBaseId, assetName, assetType, quantity } = req.body;
  if (req.user.role === "commander" && req.user.baseId !== fromBaseId) return res.status(403).send({ error: "Commander can only transfer from own base" });

  // decrease fromBase asset
  const assetFrom = await prisma.asset.findFirst({ where: { baseId: fromBaseId, name: assetName }});
  if (!assetFrom || assetFrom.quantity < quantity) return res.status(400).send({ error: "Insufficient asset quantity" });
  await prisma.asset.update({ where: { id: assetFrom.id }, data: { quantity: assetFrom.quantity - quantity }});

  // increase toBase asset
  const assetTo = await prisma.asset.findFirst({ where: { baseId: toBaseId, name: assetName }});
  if (assetTo) {
    await prisma.asset.update({ where: { id: assetTo.id }, data: { quantity: assetTo.quantity + quantity }});
  } else {
    await prisma.asset.create({ data: { name: assetName, type: assetType, quantity, baseId: toBaseId }});
  }

  const t = await prisma.transfer.create({
    data: { fromBaseId, toBaseId, assetName, assetType, quantity, createdBy: req.user.id }
  });
  res.json(t);
});

app.get("/transfers", authMiddleware, async (req, res) => {
  const { baseId } = req.query;
  const where = {};
  if (baseId) {
    const bid = parseInt(baseId);
    where.OR = [{ fromBaseId: bid }, { toBaseId: bid }];
  }
  const transfers = await prisma.transfer.findMany({ where, orderBy: { createdAt: "desc" }});
  res.json(transfers);
});

// Assignments & Expenditures
app.post("/assign", authMiddleware, requireRoles("admin","logistics","commander"), async (req, res) => {
  const { baseId, assetName, assetType, assignedTo, quantity } = req.body;
  if (req.user.role === "commander" && req.user.baseId !== baseId) return res.status(403).send({ error: "Commander can only assign from own base" });

  // check quantity
  const asset = await prisma.asset.findFirst({ where: { baseId, name: assetName }});
  if (!asset || asset.quantity < quantity) return res.status(400).send({ error: "Insufficient asset quantity" });
  await prisma.asset.update({ where: { id: asset.id }, data: { quantity: asset.quantity - quantity }});

  const asn = await prisma.assignment.create({
    data: { baseId, assetName, assetType, assignedTo, quantity, createdBy: req.user.id }
  });
  res.json(asn);
});

app.post("/expended/:id", authMiddleware, requireRoles("admin","logistics","commander"), async (req, res) => {
  const id = parseInt(req.params.id);
  const a = await prisma.assignment.update({ where: { id }, data: { expended: true }});
  res.json(a);
});

// Assets & balances (dashboard)
app.get("/assets", authMiddleware, async (req, res) => {
  const { baseId, type } = req.query;
  const where = {};
  if (baseId) where.baseId = parseInt(baseId);
  if (type) where.type = type;
  const assets = await prisma.asset.findMany({ where });
  res.json(assets);
});

// Net movements: purchases + transfers in - transfers out for a base
app.get("/movements/:baseId", authMiddleware, async (req, res) => {
  const baseId = parseInt(req.params.baseId);
  const purchases = await prisma.purchase.aggregate({ where: { baseId }, _sum: { quantity: true }});
  const inTransfers = await prisma.transfer.aggregate({ where: { toBaseId: baseId }, _sum: { quantity: true }});
  const outTransfers = await prisma.transfer.aggregate({ where: { fromBaseId: baseId }, _sum: { quantity: true }});
  res.json({
    purchases: purchases._sum.quantity || 0,
    transferIn: inTransfers._sum.quantity || 0,
    transferOut: outTransfers._sum.quantity || 0,
    netMovement: (purchases._sum.quantity||0) + (inTransfers._sum.quantity||0) - (outTransfers._sum.quantity||0)
  });
});

const port = 4000;
app.listen(port, () => console.log("Backend running on http://localhost:" + port));
