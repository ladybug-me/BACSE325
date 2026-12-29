import Image from "next/image"

function Shape() {
    return (
        <div>
            <div
            className="bg-surface rounded-full -z-10 absolute inset-0 animate-[expandShape_3s_ease-in-out_infinite_alternate]"
            ></div>
            <div
            className="bg-bg/40 rounded-full -z-11 absolute inset-0"
            ></div>
        </div>

    );
}

export default function Hero() {
    return (
        <div className="p-3 relative">
            <Shape />
            <div className="flex flex-row justify-center items-center">
                <Image
                    className="rounded-full w-45"
                    src="/avatar.png"
                    alt="avatar"
                    width={460}
                    height={460}
                />
                <h1 className="text-6xl pr-4 text-high">
                    Full Stack Development
                </h1>
            </div>
        </div>
    );
}