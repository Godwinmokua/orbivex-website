/**
 * Orbivex Technologies – Node.js Server
 * Serves the static site from the project root and mounts the inquiry API.
 */

const path = require('path');
const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const config = require('./config');
const inquiryRouter = require('./send-inquiry');

const app = express();
const ROOT = path.join(__dirname, '..');

/* Security headers (CSP disabled so inline styles/scripts keep working) */
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false
}));

/* Body parsers – the frontend posts form-urlencoded */
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true, limit: '100kb' }));

/* Block direct access to server-side files */
const BLOCKED_PREFIXES = ['/backend', '/node_modules', '/.git', '/.env'];
const BLOCKED_FILES = ['/package.json', '/package-lock.json', '/.gitignore'];

app.use(function (req, res, next) {
  for (var i = 0; i < BLOCKED_PREFIXES.length; i++) {
    var p = BLOCKED_PREFIXES[i];
    if (req.path === p || req.path.indexOf(p + '/') === 0) {
      return res.status(404).end();
    }
  }
  if (BLOCKED_FILES.indexOf(req.path) !== -1) {
    return res.status(404).end();
  }
  next();
});

/* Rate limiter for the inquiry endpoint */
const inquiryLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many inquiries submitted recently. Please wait a few minutes and try again.'
  }
});

/* API */
app.use('/api', inquiryLimiter, inquiryRouter);

/* Static site from the project root */
app.use(express.static(ROOT, {
  index: 'index.html',
  extensions: ['html']
}));

/* 404 */
app.use(function (req, res) {
  res.status(404).type('text/html').send(
    '<!doctype html><meta charset="utf-8"><title>404 – Not Found</title>' +
    '<body style="font-family:Inter,Arial,sans-serif;background:#020817;color:#fff;padding:60px;text-align:center;">' +
    '<h1 style="color:#60a5fa;">404 – Page Not Found</h1>' +
    '<p><a href="/" style="color:#1264F4;">Return to homepage</a></p></body>'
  );
});

/* Start */
app.listen(config.server.port, function () {
  console.log('');
  console.log('  Orbivex Technologies – Node.js server');
  console.log('  -----------------------------------------');
  console.log('  Site:     http://localhost:' + config.server.port + '/');
  console.log('  Contact:  http://localhost:' + config.server.port + '/contact.html');
  console.log('  API:      POST http://localhost:' + config.server.port + '/api/inquiry');
  console.log('  SMTP:     ' + config.smtp.host + ':' + config.smtp.port + ' (secure=' + config.smtp.secure + ')');
  console.log('  From:     ' + config.mailFrom.address);
  console.log('  To:       ' + config.inquiryEmail);
  console.log('');
});