import { logInfo, logError } from "./logger.js";
import crypto from "crypto";
import session from "express-session";
import axios from "axios";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import express from "express";
import cors from "cors";
import ResultRender from "./result.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(cors());

app.get('/', async (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
})

app.use(session({
  secret: crypto.randomBytes(32).toString('hex'),
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false }
}));

app.post('/sys/login', async (req, res) => {
  const { log } = req.body;
  if (!log) {
    logError('Missing log in request');
    return res.status(400).send('Missing log');
  }
  else logInfo(log);
})

app.get('/auth/linkedin', (req, res) => {
  const scope = 'openid profile email';
  const url = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${process.env.CLIENT_ID}&redirect_uri=${process.env.REDIRECT_URI}&scope=${scope}`;
  logInfo(`User link generated and user redirected`);
  res.redirect(url);
});

app.get('/auth/linkedin/callback', async (req, res) => {
  const { code } = req.query;

  if (!code) {
    logError('Missing authorization code');
    return res.status(400).send('Missing authorization code ' + code);
  }

  const tokenResponse = await axios.post('https://www.linkedin.com/oauth/v2/accessToken', null, {
    params: {
      grant_type: 'authorization_code',
      code,
      redirect_uri: process.env.REDIRECT_URI,
      client_id: process.env.CLIENT_ID,
      client_secret: process.env.CLIENT_SECRET,
    },
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
  });

  const accessToken = tokenResponse.data.access_token;
  req.session.accessToken = accessToken;

  logInfo(`Successfully obtained access token`);

  const profileResponse = await axios.get('https://api.linkedin.com/v2/userinfo', {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    }
  });

  const profileData = profileResponse.data;
  logInfo(`User profile photo url: ${profileData.picture}`);
  logInfo(`User name: ${profileData.given_name} ${profileData.family_name}`);
  logInfo(`All information getted`);

  res.send(ResultRender(profileData.picture, profileData.given_name, profileData.family_name, profileData.email));
  logInfo(`User redirected to result page`);
});

app.listen(PORT, () => {
  logInfo(`Server started on port ${PORT}`);
});