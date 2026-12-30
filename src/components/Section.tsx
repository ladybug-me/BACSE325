import Image from "next/image";
import { getWallpaperPath } from "@/services/Background";

interface SectionProps {
    children: React.ReactNode;
};

var idx = 0;


export default function Section({children} : SectionProps) {
    return (
        <section className="w-full min-h-screen overflow-hidden relative p-10">
            <Image
                src={getWallpaperPath()}
                alt="bg"
                fill
                className="object-cover -z-10 mask-r-from-60% mask-b-from-60% mask-l-from-60%"
                preload
            />
            <div className="flex flex-col items-center gap-10 relative z-10">
                {children}
            </div>
        </section>
    );
}