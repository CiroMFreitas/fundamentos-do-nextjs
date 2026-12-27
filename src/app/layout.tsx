import { Layout } from "@/components/layout";
import "@/styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Site.set',
    description: 'Venda seus produtos como afiliado em um único lugar',
    robots: "index, follow",
    openGraph: {
        title: "Site.Set",
        description: "Venda seus produtos como afiliado em um único lugar",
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
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body>
                <Layout>
                    {children}
                </Layout>
            </body>
        </html>
    )
}
