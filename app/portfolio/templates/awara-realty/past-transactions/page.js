import { AwaraAssets, loadAwaraPage } from "../shared";

const { body: html, metadata: pageMetadata } = loadAwaraPage("past-transactions.html");

export const metadata = {
  title: pageMetadata.title || "Recent Sales | Awara Realty",
  description: pageMetadata.description || "View our recent successful transactions.",
};

export default function AwaraPastTransactions() {
  return (
    <>
      <AwaraAssets />
      <div dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
    </>
  );
}
