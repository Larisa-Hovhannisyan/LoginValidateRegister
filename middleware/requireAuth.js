function requireAuth(req, res, next) {
  if (req.session && req.session.user) return next();
  return res.redirect('/login');
}

function redirectIfAuthed(req, res, next) {
  if (req.session && req.session.user) return res.redirect('/dashboard');
  next();
}

function requireRole(role) {
  return (req, res, next) => {
    const user = req.session?.user;
    if (!user) return res.redirect('/login');
    if (user.role === role) return next();
    return res.status(404).json({ error });
  };
}

module.exports = { requireAuth, redirectIfAuthed, requireRole };

