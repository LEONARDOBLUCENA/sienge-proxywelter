const express = require('express');
const fetch = require('node-fetch');
const app = express();

const SIENGE_USER = 'welter-apiclaude';
const SIENGE_PASS = 'IPTrbfiej5uRLAFFbjg1nmL6RPGaONBs';
const SIENGE_BASE = 'https://api.sienge.com.br/welter/public/api/bulk-data/v1';
const CREDS = Buffer.from(`${SIENGE_USER}:${SIENGE_PASS}`).toString('base64');

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

app.get('/sienge/outcome', async (req, res) => {
  try {
    const { start, end } = req.query;
    const url = `${SIENGE_BASE}/outcome?startDate=${start}&endDate=${end}&selectionType=P&correctionIndexerId=0&correctionDate=${end}`;
    const resp = await fetch(url, { headers: { 'Authorization': `Basic ${CREDS}` } });
    const data = await resp.json();
    res.json(data);
  } catch(e) {
    res.status(500).json({ error: e.message });
  }
});

// Contas Recebidas: parcelas com baixa (completedBills=S, selectionType=P)
app.get('/sienge/income', async (req, res) => {
  try {
    const { start, end } = req.query;
    const url = `${SIENGE_BASE}/income?startDate=${start}&endDate=${end}&selectionType=P&correctionIndexerId=0&correctionDate=${end}&completedBills=S`;
    const resp = await fetch(url, { headers: { 'Authorization': `Basic ${CREDS}` } });
    const data = await resp.json();
    res.json(data);
  } catch(e) {
    res.status(500).json({ error: e.message });
  }
});

// Contas a Receber: parcelas em aberto (sem completedBills, selectionType=D)
app.get('/sienge/areceber', async (req, res) => {
  try {
    const { start, end } = req.query;
    const url = `${SIENGE_BASE}/income?startDate=${start}&endDate=${end}&selectionType=D&correctionIndexerId=0&correctionDate=${end}`;
    const resp = await fetch(url, { headers: { 'Authorization': `Basic ${CREDS}` } });
    const data = await resp.json();
    res.json(data);
  } catch(e) {
    res.status(500).json({ error: e.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Proxy rodando na porta ${PORT}`));
