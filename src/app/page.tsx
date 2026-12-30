import Hero from "@/components/HeroSection";
import Table from "@/components/Table";
import Section from "@/components/Section";
import "@/services/Background";


export default function HOME() {
    return (
        <div className="">
            <Section>
                <header>
                    <Hero />
                </header>
                <main className="flex flex-col w-full h-full items-center">
                    <Table />
                </main>
            </Section>
        </div>
    );
}