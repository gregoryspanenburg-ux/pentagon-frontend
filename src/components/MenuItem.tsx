import {Link} from "react-router";
import type {ReactNode} from "react";

interface MenuItemProps {
    to?: string;
    name: string;
    children?: ReactNode;
}

export function MenuItem({to="", name, children}: MenuItemProps) {
    return(
        <Link to={to}>
            <div className="h-full flex items-center relative group">
                <p className={`text-md px-3 py-1 transition-all duration-300 ease-in-out w-full ${!children && "hover:rounded-md hover:bg-gray-200"}`}>{name}</p>
                {children && (
                    <div className="invisible opacity-0 absolute top-8 left-0 flex flex-col border border-gray-200 rounded-md min-w-[10em] px-2 py-1 bg-white transition-all duration-200 ease-in-out group-hover:opacity-100 group-hover:visible">
                        {children}
                    </div>
                )}

            </div>
        </Link>
    )
}