require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();

// Behind Nginx + Cloudflare — trust the proxy chain so req.protocol reflects the real client request
app.set('trust proxy', true);

// Canonical-host/HTTPS enforcement only applies in production. Staging is meant to be reachable
// through several different addresses at once (bare IP on 80, 443, and 3001), so it skips this
// entirely rather than bouncing between them.
const IS_STAGING = process.env.APP_ENV === 'staging';
let CANONICAL_HOST = null;
let REQUIRE_HTTPS = false;
if (!IS_STAGING) {
  try {
    const appUrl = new URL(process.env.APP_URL || '');
    CANONICAL_HOST = appUrl.host; // includes the port when one is set, e.g. "internships.royalmedia.co.ke"
    REQUIRE_HTTPS = appUrl.protocol === 'https:';
  } catch (e) {
    // APP_URL missing or invalid — skip host/protocol enforcement rather than break the app.
  }
}

app.use((req, res, next) => {
  if (!CANONICAL_HOST) return next();
  const wrongHost = req.headers.host !== CANONICAL_HOST;
  const wrongProto = REQUIRE_HTTPS && req.protocol !== 'https';
  if (wrongHost || wrongProto) {
    const proto = REQUIRE_HTTPS ? 'https' : req.protocol;
    return res.redirect(301, `${proto}://${CANONICAL_HOST}${req.originalUrl}`);
  }
  next();
});

app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

app.use('/api', require('./routes/auth'));
app.use('/api', require('./routes/admin'));
app.use('/api', require('./routes/meta'));
app.use('/api', require('./routes/cohorts'));
app.use('/api', require('./routes/nominations'));
app.use('/api', require('./routes/students'));
app.use('/api', require('./routes/dashboard'));
app.use('/api', require('./routes/export'));

// Multer / general error handler so upload errors come back as clean JSON
app.use((err, req, res, next) => {
  if (err) {
    console.error(err);
    return res.status(400).json({ error: err.message || 'Something went wrong.' });
  }
  next();
});

app.use(express.static(path.join(__dirname, 'public')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Internship Nomination System listening on port ${PORT}`));

module.exports = app;
