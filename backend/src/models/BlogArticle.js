import mongoose from 'mongoose';

const sectionSchema = new mongoose.Schema(
  {
    heading: { type: String, required: true },
    level: { type: Number, enum: [2, 3], default: 2 },
    paragraphs: { type: [String], default: [] },
    bullets: { type: [String], default: [] },
    exampleQuote: { type: String, default: '' },
  },
  { _id: false }
);

const blogArticleSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, index: true },
    title: { type: String, required: true, trim: true },
    seoTitle: { type: String, required: true, trim: true },
    metaDescription: { type: String, required: true, trim: true },
    primaryKeyword: { type: String, required: true, trim: true },
    secondaryKeywords: { type: [String], default: [] },
    category: { type: String, required: true, trim: true, index: true },
    excerpt: { type: String, required: true, trim: true },
    intro: { type: String, required: true, trim: true },
    readingTime: { type: String, required: true },
    authorName: { type: String, default: 'Noor' },
    authorRole: { type: String, default: 'Emotional Wellness Writer, Rooh Diary' },
    authorBio: {
      type: String,
      default:
        'Writing contemplative guides on mindful journaling, emotional clarity, and gentle self-discovery.',
    },
    imageUrl: { type: String, required: true },
    imageAlt: { type: String, required: true },
    sections: { type: [sectionSchema], default: [] },
    internalLinks: {
      type: [
        {
          label: String,
          to: String,
        },
      ],
      default: [],
    },
    conclusion: { type: String, required: true },
    ctaTitle: { type: String, default: 'Ready to sit with your own thoughts?' },
    ctaText: { type: String, default: 'Open your private sanctuary and write a single honest page.' },
    ctaLink: { type: String, default: '/write' },
    isFeatured: { type: Boolean, default: false },
    publishedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const BlogArticle = mongoose.model('BlogArticle', blogArticleSchema);
