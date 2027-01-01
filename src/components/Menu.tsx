import pentagon_logo from "../assets/pentagon.png";
import type {ReactNode} from "react";

interface MenuProps {
    children: ReactNode;
}

export function Menu({children}: MenuProps) {
    return (
        <nav className="flex px-2 py-1 border-b border-gray-200 h-[3em]">
            <img src={pentagon_logo} alt="Pentagon logo"
                 className="img img-fluid object-contain my-auto mr-4 h-[1.5em]"/>

            <div className="flex item-center gap-3">
                {children}
            </div>
        </nav>
    )
}