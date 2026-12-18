import { ArrowRight, Store } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";

export function CallToAction() {
    return (
        <section className="relative font-sans py-24 text-gray-100">
            <div className="absolute inset-0 bg-[url('/background-footer.svg')] bg-cover bg-center bg-no-repeat opacity-90" />

            <div className="container relative">
                <div className="flex flex-col items-center gap-6 text-center">
                    <div className="p-4 bg-cyan-300 w-fit rounded-full">
                        <Store className="text-cyan-100" />
                    </div>

                    <h2 className="text-balance text-heading-xl">Crie uma loja online e inicie suas vendas ainda hoje</h2>

                    <Button variant="primary" className="mt-4" asChild>
                        <Link href="/criar-loja">
                            Criar loja grátis
                            <ArrowRight />
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
