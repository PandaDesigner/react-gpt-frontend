import type { LucideProps } from 'lucide-react';
import { NavLink } from 'react-router-dom';

interface SidebarMenuItemProps {
    item: {
        to: string;
        icon: React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>;
        title: string;
        description: string;
        component: JSX.Element;
    }
}


export const SidebarMenuItem = ({
    item
}: SidebarMenuItemProps) => {
    const Icon = item.icon;
    return (
        <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => (
                isActive
                    ? `flex flex-col gap-0 px-4 py-2 
                                            rounded-md text-white/80 hover:text-white 
                                            bg-white/10 transition-all 
                                            duration-200 group`
                    : `flex flex-col gap-0 px-4 py-2 
                                            rounded-md text-white/80 hover:bg-amber-100/10
                                            transition-all duration-200 group`
            )}
        >
            <div className='flex items-center gap-3'>
                <Icon />
                <span className="font-medium">{item.title}</span>
            </div>
            <span
                className="text-[12px] font-light text-white/60 hover:text-white">
                {item.description}</span>
        </NavLink>
    );
};