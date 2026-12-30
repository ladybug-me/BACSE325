
function delay(time : number) {
    // sleep timer
}

interface LinkProps {
    label: string;
    link: string;
};

function Link({label, link} : LinkProps) {
    return (
        <a href={link}
            className="hover:underline underline-offset-4"
        >
            {label}
        </a>
    )
}

export {Link, delay}