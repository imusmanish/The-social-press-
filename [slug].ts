import type { NextApiRequest, NextApiResponse } from 'next';
import dbConnect from '@/lib/mongodb';
import Article from '@/models/Article';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  await dbConnect();

  const { slug } = req.query;

  if (req.method === 'GET') {
    try {
      const article = await Article.findOne({ slug, status: 'published' })
        .populate('author', 'name');

      if (!article) {
        return res.status(404).json({ message: 'Article not found' });
      }

      // Increment views
      article.views += 1;
      await article.save();

      res.status(200).json(article);
    } catch (error) {
      console.error('Get article error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
