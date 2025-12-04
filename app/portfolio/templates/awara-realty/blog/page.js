import { AwaraBlogAssets, loadAwaraPage } from "../shared";

const { body: html, metadata: pageMetadata } = loadAwaraPage("blog.html");

export const metadata = {
  title: pageMetadata.title || "Blog | Awara Realty",
  description: pageMetadata.description || "Real estate insights and professional guidance.",
};

export default function AwaraBlog() {
  return (
    <>
      <AwaraBlogAssets />
      <div dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
    </>
  );
}
