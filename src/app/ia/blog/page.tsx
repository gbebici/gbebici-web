// Lista de posts da área "ia" do blog. O conteúdo e o layout ficam em components/blog/BlogViews.
// Revalida a cada hora para os posts agendados aparecerem sozinhos no horário marcado.
import { BlogList, listMetadata } from "@/components/blog/BlogViews";

export const revalidate = 3600;
export const generateMetadata = () => listMetadata("ia");

const Page = () => <BlogList area="ia" />;

export default Page;
