import PagesNavigator from "@/components/PagesNavigator";
import ThemeToggle from "@/components/ThemeToggle";
import "@/styles/_app.scss";

const newTab = { target: "_blank" };
const external = { rel: "noopener noreferrer", style: { cursor: "alias" } };

export default function App({ Component, pageProps }) {
  return (
    <>
      <PagesNavigator
        rows={[
          [
            { name: "main", url: "/" },
            { name: "cos gallery", url: "/-/cos_gallery" },
            { name: "3d showcases", url: "/-/3d_showcases" },
            { name: "cos travel guide", url: "https://app.notion.com/p/Cos-Travel-Guide-3b513355dda482efb97f819d1e1e4b99", ...newTab, ...external },
          ],
          [
            { name: "cos plan tmplr", url: "https://soumasandesu.github.io/cos-plan-templater", ...newTab, ...external },
            { name: "event map drawr", url: "https://soumasandesu.github.io/acg-doujin-event-map-drawer", ...newTab, ...external },
          ],
        ]}
      />
      <ThemeToggle />
      <Component {...pageProps} />
    </>
  );
}
