import React from 'react';
import { NavLink } from 'react-router-dom';
import { MenuBarProps } from '@/interfaces/globalInterfaces';

const MenuBar: React.FC<MenuBarProps> = ({ menuItems }) => (
    <nav className="flex gap-7 text-sm">
        {menuItems.map((item) => (
            <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                    `border-b-2 py-1 transition-colors hover:text-white ${isActive ? 'border-accent text-white' : 'border-transparent text-muted'}`
                }
            >
                {item.name}
            </NavLink>
        ))}
    </nav>
);

export default MenuBar;
