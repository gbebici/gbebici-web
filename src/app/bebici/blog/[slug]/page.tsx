// Post da área "bebici" do blog. Layout em components/blog/BlogViews.
// dynamicParams = true: um post agendado passa a abrir no horário marcado, sem novo deploy.
// Endereço sem post publicado continua dando 404.
import { BlogPostView, postMetadata, postStaticParams } from "@/components/blog/BlogViews";

type Params = { slug: string };

export const revalidate = 3600;
export const dynamicParams = true;
export const generateStaticParams = (): Params[] => postStaticParams("bebici");

export const generateMetadata = async ({ params }: { params: Promise<Params> }) =>
  postMetadata("bebici", (await params).slug);

const Page = async ({ params }: { params: Promise<Params> }) => <BlogPostView area="bebici" slug={(await params).slug} />;

export default Page;
