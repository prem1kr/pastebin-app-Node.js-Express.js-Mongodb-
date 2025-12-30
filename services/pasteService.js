export const isExpired = (paste) =>
  paste.expireAt && paste.expireAt < new Date();

export const incrementViewsAndCheckLimit = async (paste) => {
  paste.views += 1;

  if (paste.maxViews && paste.views >= paste.maxViews) {
    await paste.deleteOne();
    return true; 
  }

  await paste.save();
  return false;
};
