import { Paste } from "../models/Paste.js";
import { generateSlug } from "../utils/slugGenerator.js";
import { isExpired, incrementViewsAndCheckLimit } from "../services/pasteService.js";

export const createPaste = async (req, res) => {
  try {
    const { content, expireAfterSeconds, maxViews } = req.body;

    const slug = generateSlug();

    const paste = new Paste({
      slug,
      content,
      maxViews: maxViews || null,
      expireAt: expireAfterSeconds
        ? new Date(Date.now() + expireAfterSeconds * 1000)
        : null
    });

    await paste.save();

    res.status(201).json({
      message: "Paste created",
      url: `http://localhost:3000/api/paste/${slug}`
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getPaste = async (req, res) => {
  try {
    const paste = await Paste.findOne({ slug: req.params.slug });

    if (!paste) {
      return res.status(404).json({ error: "Paste not found" });
    }

    if (isExpired(paste)) {
      await paste.deleteOne();
      return res.status(410).json({ error: "Paste expired" });
    }

    const expired = await incrementViewsAndCheckLimit(paste);

    res.status(200).json({
      content: paste.content,
      expiredAfterThisView: expired
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
