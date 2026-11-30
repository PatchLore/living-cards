import type { Metadata } from "next";
import KidsStudio from "../../components/kids/KidsStudio";
import { isKidsSceneForSale, KIDS_SCENES, type KidsPersonalisation } from "../../lib/kids";

type Params = Record<string, string | string[] | undefined>;
type Props = { searchParams: Promise<Params> };
const first = (value: string | string[] | undefined) => Array.isArray(value) ? value[0] : value;

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;
  const personalised = Object.keys(params).length > 0;
  return {
    title: "For Kids — Christmas Colouring Book & Personalised Stories",
    description: "Shop CardRoots' 22-page A4 Christmas colouring book PDF for £3.99, plus personalised Santa stories, keepsakes and printable screen-free activities.",
    alternates: { canonical: "/kids" },
    robots: personalised ? { index: false, follow: false, noarchive: true, googleBot: { index: false, follow: false } } : { index: true, follow: true },
    referrer: "no-referrer",
    openGraph: { title: "Christmas Colouring Book & Activities for Kids | CardRoots", description: "A 22-page A4 Christmas colouring book PDF, personalised keepsakes and printable activities for kids.", url: "/kids" },
    twitter: { title: "Christmas Colouring Book & Kids Activities | CardRoots", description: "A 22-page A4 Christmas colouring book PDF, personalised keepsakes and printable activities for kids." },
  };
}

export default async function KidsPage({ searchParams }: Props) {
  const params = await searchParams;
  const requestedScene = first(params.scene);
  const scene = isKidsSceneForSale(requestedScene) ? requestedScene : "santa";
  const config = KIDS_SCENES[scene];
  // Only the product and package come from the URL. Names and messages stay in
  // the studio's session draft, never in links, history or analytics.
  const initialData: KidsPersonalisation = {
    scene,
    recipientName: "Leo",
    extraDetail: config.defaultExtra,
    customMessage: config.defaultMessage,
    packageType: first(params.package) === "single" ? "single" : "bundle",
  };
  // The full, unwatermarked experience is only served from a purchased /c/ link.
  return <KidsStudio key={JSON.stringify(initialData)} initialData={initialData} sceneFromUrl={isKidsSceneForSale(requestedScene)} />;
}
