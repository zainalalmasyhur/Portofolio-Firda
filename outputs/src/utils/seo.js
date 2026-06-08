export const setSeo = (seo) => {
  document.title = seo.title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", seo.description);
  document.querySelector('meta[name="keywords"]')?.setAttribute("content", seo.keywords);
};
