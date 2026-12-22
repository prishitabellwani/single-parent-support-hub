const router = require('express').Router();
const db = require('../db');
const { auth, allowRoles } = require('../middleware/auth');

// Every route in this file requires an admin account.
router.use(auth, allowRoles('admin'));

// Dashboard statistics and management lists
router.get('/overview', async (req, res) => {
  try {
    const [[users]] = await db.query(
      'SELECT COUNT(*) AS total FROM users'
    );

    const [[posts]] = await db.query(
      "SELECT COUNT(*) AS total FROM posts WHERE status = 'published'"
    );

    const [[jobs]] = await db.query(
      "SELECT COUNT(*) AS total FROM jobs WHERE status = 'published'"
    );

    const [[resources]] = await db.query(
      "SELECT COUNT(*) AS total FROM resources WHERE status = 'published'"
    );

    const [[childcare]] = await db.query(
      "SELECT COUNT(*) AS total FROM childcare_providers WHERE status = 'published'"
    );

    const [postList] = await db.query(`
      SELECT p.id, p.content, p.status, p.created_at,
             u.name AS author
      FROM posts p
      JOIN users u ON u.id = p.user_id
      ORDER BY p.created_at DESC
      LIMIT 50
    `);

    const [resourceList] = await db.query(`
      SELECT id, title, category, verification_status, status
      FROM resources
      ORDER BY created_at DESC
      LIMIT 50
    `);

    const [childcareList] = await db.query(`
      SELECT id, name, area, care_type, verification_status, status
      FROM childcare_providers
      ORDER BY created_at DESC
      LIMIT 50
    `);

    res.json({
      stats: {
        users: users.total,
        posts: posts.total,
        jobs: jobs.total,
        resources: resources.total,
        childcare: childcare.total
      },
      posts: postList,
      resources: resourceList,
      childcare: childcareList
    });
  } catch (error) {
    console.error('Admin overview:', error);
    res.status(500).json({ message: 'Could not load admin dashboard.' });
  }
});

// Approve, hide or remove a community post
router.patch('/posts/:id', async (req, res) => {
  try {
    const allowed = ['published', 'hidden', 'removed'];
    const { status } = req.body;

    if (!allowed.includes(status)) {
      return res.status(400).json({ message: 'Invalid post status.' });
    }

    const [result] = await db.query(
      'UPDATE posts SET status = ? WHERE id = ?',
      [status, Number(req.params.id)]
    );

    if (!result.affectedRows) {
      return res.status(404).json({ message: 'Post not found.' });
    }

    res.json({ message: 'Post status updated.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not update post.' });
  }
});

// Publish or hide a resource
router.patch('/resources/:id', async (req, res) => {
  try {
    const allowed = ['draft', 'published', 'hidden'];
    const { status } = req.body;

    if (!allowed.includes(status)) {
      return res.status(400).json({ message: 'Invalid resource status.' });
    }

    const [result] = await db.query(
      'UPDATE resources SET status = ? WHERE id = ?',
      [status, Number(req.params.id)]
    );

    if (!result.affectedRows) {
      return res.status(404).json({ message: 'Resource not found.' });
    }

    res.json({ message: 'Resource status updated.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not update resource.' });
  }
});

// Verify or unverify a childcare provider
router.patch('/childcare/:id', async (req, res) => {
  try {
    const allowed = ['verified', 'pending', 'unverified'];
    const { verification_status } = req.body;

    if (!allowed.includes(verification_status)) {
      return res.status(400).json({
        message: 'Invalid verification status.'
      });
    }

    const [result] = await db.query(
      'UPDATE childcare_providers SET verification_status = ? WHERE id = ?',
      [verification_status, Number(req.params.id)]
    );

    if (!result.affectedRows) {
      return res.status(404).json({ message: 'Provider not found.' });
    }

    res.json({ message: 'Provider verification updated.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not update provider.' });
  }
});

module.exports = router;