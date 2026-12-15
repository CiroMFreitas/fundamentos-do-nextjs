import { PT_Sans_Caption } from "next/font/google";
import Image from "next/image";

const ptSansCaption = PT_Sans_Caption({
    subsets: ["latin"],
    weight: "700",
});

const custometStories = [
    {
        content: "Criar minha loja com o site.set foi a melhor decisão para o meu negócio. A plataforma é super intuitiva, e consegui colocar meus produtos à venda em poucos minutos.",
        author: {
            name: "Annette Bones",
            role: "CEO na Anne Corp",
            avatarUrl: "/annette-bones.svg"
        }
    },
    {
        content: "Transformar minha ideia em uma loja online foi fácil e rápido. Adorei as opções de personalização e a simplicidade para gerenciar os pedidos. Já vejo meus produtos alcançando mais pessoas!",
        author: {
            name: "Jacob Jones",
            role: "CEO na JJ Org",
            avatarUrl: "/jacob-jones.svg"
        }
    }
]

export function CustomerStorySection() {
    return (
        <section className="container py-8 md:py-10 text-gray-100">
            <div className="flex flex-col items-center gap-12">
                <h2 className={`${ptSansCaption.className} text-heading-xl`}>Quem utiliza, aprova!</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {custometStories.map((story) => (
                    <div key={story.author.name} className="flex flex-col gap-6 rounded-lg bg-gray-500 p-6 md:p-12">
                        <p className="text-gray-200 text-balance">{story.content}</p>

                        <div className="flex items-center gap-4">
                            <div className="relative h-10 w-10 overflow-hidden rounded-full">
                                <Image
                                    src={story.author.avatarUrl}
                                    alt={story.author.name}
                                    className="object-cover"
                                    fill
                                />
                            </div>

                            <div className="flex flex-col">
                                <strong className="text-gray-200 text-sm">{story.author.name}</strong>

                                <span className="text-gray-300 text-xs">{story.author.role}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}