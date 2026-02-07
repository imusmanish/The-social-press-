import type { NextApiRequest, NextApiResponse } from 'next';
import dbConnect from '@/lib/mongodb';
import Article from '@/models/Article';
import { getUserFromRequest } from '@/utils/auth';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  await dbConnect();

  if (req.method === 'GET') {
    try {
      const { category, tag, search, language, featured, limit = 10, page = 1 } = req.query;
      
      const query: any = { status: 'published' };
      
      if (category) query.category = category;
      if (tag) query.tags = tag;
      if (language) query.language = language;
      if (featured) query.featured = true;
      if (search) {
        query.$text = { $search: search as string };
      }

      const skip = (Number(page) - 1) * Number(limit);
      
      const articles = await Article.find(query)
        .populate('author', 'name')
        .sort({ createdAt: -1 })
        .limit(Number(limit))
        .skip(skip);

      const total = await Article.countDocuments(query);

      res.status(200).json({
        articles,
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total,
          pages: Math.ceil(total / Number(limit)),
        },
      });
    } catch (error) {
      console.error('Get articles error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  } else if (req.method === 'POST') {
    try {
      const user = getUserFromRequest(req);
      
      if (!user || !['admin', 'editor', 'hindi-editor'].includes(user.role)) {
        return res.status(401).json({ message: 'Unauthorized' });
      }

      const article = await Article.create({
        ...req.body,
        author: user.userId,
      });

      res.status(201).json(article);
    } catch (error) {
      console.error('Create article error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
