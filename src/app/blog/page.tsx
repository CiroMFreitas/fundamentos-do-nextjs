import { BlogList } from "@/templates/blog";
import { allPosts } from "contentlayer";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Blog",
    description: "Dicas e estratégias para impulsionar se negócio",
    robots: "index, follow",
    openGraph: {
        title: "Blog",
        description: "Dicas e estratégias para impulsionar se negócio",
        url: "* tem que ser a url da imagem na produção *",
        siteName: "Site.Set",
        locale: "pt_BR",
        type: "website",
        images: [
            {
                url: "* tem que ser a url da imagem na produção *",
                width: 800,
                height: 600,
                alt: "Site.Set"
            }
        ]
    }
};

export default function BlogListPage() {
    const sortedPosts = allPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return (
        <BlogList posts={sortedPosts} />
    )
}