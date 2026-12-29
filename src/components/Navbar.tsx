import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import MenuButton from './MenuButton';
import { HomeOutlined, ProfileOutlined, ProjectOutlined, ToolOutlined } from "@ant-design/icons";
import { MenuItemProps } from '../interfaces/globalInterfaces';
import MenuBar from './MenuBar';
import { ROUTES } from '@/routes';


const Navbar: React.FC = () => {
    const [isComp, setIsComp] = useState(true);

    const menuItems: MenuItemProps[] = [
        { name: 'Home', path: ROUTES.home, icon: <HomeOutlined className="mr-2" /> },
        { name: 'Projects', path: ROUTES.projects, icon: <ProjectOutlined className="mr-2" /> },
        { name: 'Skills', path: ROUTES.skills, icon: <ToolOutlined className="mr-2" /> },
        { name: 'Certificates', path: ROUTES.certificates, icon: <ProfileOutlined className="mr-2" /> },
    ];

    useEffect(() => {
        const handleResize = () => {
            setIsComp(window.innerWidth > 1050);
        };
        
        handleResize();
        window.addEventListener('resize', handleResize);
        
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <div className="sticky top-0 z-20 border-b border-line bg-page/80 backdrop-blur">
            <div className="mx-auto flex h-16 max-w-content items-center justify-between px-6">
                <Link to={ROUTES.home} className="font-bold text-white hover:text-white">Nuthapon.S</Link>
                {isComp ? <MenuBar menuItems={menuItems} /> : <MenuButton menuItems={menuItems} />}
            </div>
        </div>
    );
};

export default Navbar;
