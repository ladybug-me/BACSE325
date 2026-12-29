import {Link} from "@/components/Utilities"
import { projects } from "./Data";

interface TEnteryProps {
    label: string;
    link: string;
};

var i = 1;

function Count() {
    const val = i++%10;
    return val==0?10:val;
}

function TEntery({label, link}: TEnteryProps) {
    return (
        <tr className="">
            <td className="text-center p-3 border-r border-high">{Count()}</td>
            <td className="text-center text-white"><Link label={label} link={link}/></td>
        </tr>
    )
}

function Thead() {
    return (
        <thead>
                <tr className="border-b border-high">
                <th className="p-3 border-r border-high" scope="col">LAB</th>
                <th className="" scope="col">NAME</th>
            </tr>
        </thead>
    )
}

interface SubTableProps {
    children: React.ReactNode
}

function SubTable({children} : SubTableProps) {
    return (
        <table className="text-3xl w-full h-full max-w-2xl bg-surface rounded-4xl text-white/80">
            <Thead />
            <tbody className="">
                {children}
            </tbody>
        </table>    
    );
}

export default function Table() {
    let subset1 = projects.slice(0,5);
    let subset2 = projects.slice(5,11);
    const tableItems1 = subset1.map(project =>
        <TEntery key={project.id} label={project.label} link={project.link} />
    )
    const tableItems2 = subset2.map(project => 
        <TEntery key={project.id} label={project.label} link={project.link} />
    )
    return (
        <div className="flex flex-row w-screen justify-center gap-10">
            <SubTable>
                {tableItems1}
            </SubTable>
            <SubTable>
                {tableItems2}
            </SubTable>
        </div>
    );
}