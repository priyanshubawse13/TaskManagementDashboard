const validateTask = (req, res, next) => {
  const { title } = req.body;

  if (!title || title.trim().length === 0) {
    return res.status(400).json({ message: 'Task title is required' });
  }

  if (title.length > 100) {
    return res.status(400).json({ message: 'Title must be 100 characters or less' });
  }

  if (req.body.status && !['todo', 'in-progress', 'done'].includes(req.body.status)) {
    return res.status(400).json({ message: 'Invalid status value' });
  }

  if (req.body.priority && !['low', 'medium', 'high'].includes(req.body.priority)) {
    return res.status(400).json({ message: 'Invalid priority value' });
  }

  next();
};

const validateRegister = (req, res, next) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  }

  const emailRegex = /^\S+@\S+\.\S+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Please provide a valid email' });
  }

  next();
};

module.exports = { validateTask, validateRegister };
