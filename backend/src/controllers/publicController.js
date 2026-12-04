import { BlogArticle } from '../models/BlogArticle.js';
import { NewsletterSubscriber } from '../models/NewsletterSubscriber.js';
import { ContactMessage } from '../models/ContactMessage.js';
import { PROMPT_CATEGORIES, getAllPromptsFlat } from '../seed/promptsData.js';
import { seedBlogArticlesIfEmpty } from '../seed/seedService.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function listBlogArticles(req, res, next) {
  try {
    await seedBlogArticlesIfEmpty();
    const { search, category, featured } = req.query;
    const filter = {};

    if (category && category !== 'All') {
      filter.category = category;
    }
    if (featured === 'true') {
      filter.isFeatured = true;
    }
    if (search && String(search).trim()) {
      const q = String(search).trim();
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { excerpt: { $regex: q, $options: 'i' } },
        { category: { $regex: q, $options: 'i' } },
        { primaryKeyword: { $regex: q, $options: 'i' } },
      ];
    }

    const articles = await BlogArticle.find(filter)
      .sort({ publishedAt: -1 })
      .select('-sections')
      .lean();

    const categories = ['All', ...(await BlogArticle.distinct('category'))];

    res.json({ articles, categories });
  } catch (err) {
    next(err);
  }
}

export async function getBlogArticle(req, res, next) {
  try {
    await seedBlogArticlesIfEmpty();
    const article = await BlogArticle.findOne({ slug: req.params.slug }).lean();
    if (!article) {
      return res.status(404).json({ message: 'Article not found.' });
    }

    const related = await BlogArticle.find({
      slug: { $ne: article.slug },
    })
      .sort({ publishedAt: -1 })
      .limit(3)
      .select('slug title excerpt readingTime category imageUrl imageAlt publishedAt')
      .lean();

    res.json({ article, related });
  } catch (err) {
    next(err);
  }
}

export async function listPrompts(req, res, next) {
  try {
    const { category, random } = req.query;
    if (random === 'true') {
      const pool =
        category && category !== 'all'
          ? getAllPromptsFlat().filter(
              (p) => p.categoryId === category || p.category.toLowerCase() === category.toLowerCase()
            )
          : getAllPromptsFlat();
      const picked = pool[Math.floor(Math.random() * pool.length)] || getAllPromptsFlat()[0];
      return res.json({ prompt: picked });
    }

    res.json({
      categories: PROMPT_CATEGORIES,
      totalPrompts: getAllPromptsFlat().length,
    });
  } catch (err) {
    next(err);
  }
}

export async function subscribeNewsletter(req, res, next) {
  try {
    const { email, source } = req.body;
    const cleaned = String(email || '').toLowerCase().trim();
    if (!EMAIL_REGEX.test(cleaned)) {
      return res.status(400).json({ message: 'Please enter a valid email address.' });
    }

    const existing = await NewsletterSubscriber.findOne({ email: cleaned });
    if (existing) {
      return res.json({
        message: 'You are already subscribed to Rooh Diary’s quiet reflections.',
        alreadySubscribed: true,
      });
    }

    await NewsletterSubscriber.create({
      email: cleaned,
      source: source || 'homepage',
    });

    res.status(201).json({
      message: 'Welcome to the circle. Gentle Sunday reflections will arrive softly.',
      alreadySubscribed: false,
    });
  } catch (err) {
    next(err);
  }
}

export async function submitContactMessage(req, res, next) {
  try {
    const { name, email, subject, message } = req.body;
    const cleanName = String(name || '').trim();
    const cleanEmail = String(email || '').toLowerCase().trim();
    const cleanMessage = String(message || '').trim();

    if (!cleanName || cleanName.length < 2) {
      return res.status(400).json({ message: 'Please enter your name.' });
    }
    if (!EMAIL_REGEX.test(cleanEmail)) {
      return res.status(400).json({ message: 'Please enter a valid email address.' });
    }
    if (!cleanMessage || cleanMessage.length < 10) {
      return res.status(400).json({ message: 'Please write a message of at least 10 characters.' });
    }

    const saved = await ContactMessage.create({
      name: cleanName,
      email: cleanEmail,
      subject: String(subject || 'General Inquiry').trim(),
      message: cleanMessage,
    });

    res.status(201).json({
      message: 'Thank you for reaching out. Your note has been received warmly.',
      id: saved._id,
    });
  } catch (err) {
    next(err);
  }
}
