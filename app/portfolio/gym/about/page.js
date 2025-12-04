import { GymAssets } from "../shared";
import { loadGymPage } from "../loadGymPage";

const { body: html, metadata: pageMetadata } = loadGymPage("about.html");

export const metadata = {
  title: pageMetadata.title,
  description: pageMetadata.description,
  robots: {
    index: false,
    follow: false
  }
};

export default function GymAbout() {
  return (
    <>
      <GymAssets />
      <div dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
    </>
  );
}
