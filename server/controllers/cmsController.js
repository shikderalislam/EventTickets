import SiteContent from '../models/SiteContent.js';
import { AppError } from '../utils/errorHandler.js';

export const getContent = async (req, res, next) => {
  try {
    const { section } = req.params;
    let content = await SiteContent.findOne({ section });

    if (!content) {
      content = await SiteContent.create({
        section,
        content: {},
      });
    }

    res.json({
      success: true,
      data: content,
    });
  } catch (error) {
    next(error);
  }
};

export const updateContent = async (req, res, next) => {
  try {
    const { section } = req.params;
    const { content } = req.body;

    let siteContent = await SiteContent.findOne({ section });

    if (!siteContent) {
      siteContent = await SiteContent.create({
        section,
        content,
      });
    } else {
      siteContent.content = content;
      await siteContent.save();
    }

    res.json({
      success: true,
      message: 'Content updated',
      data: siteContent,
    });
  } catch (error) {
    next(error);
  }
};
