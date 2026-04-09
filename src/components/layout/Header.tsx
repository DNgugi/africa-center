import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMenuByName, MenuItem } from '../../services/wordpress';
import { MenuIcon, XIcon, FacebookIcon, InstagramIcon, YoutubeIcon, LinkedinIcon } from 'lucide-react';
export function Header() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<number | null>(null);
  useEffect(() => {
    async function fetchMenu() {
      const menu = await getMenuByName('primary');
      if (menu) {
        setMenuItems(menu.items);
      } else {
        // Fallback navigation if API fails
        setMenuItems([{
          id: 1,
          title: 'Home',
          url: '/'
        }, {
          id: 2,
          title: 'Schools',
          url: '#',
          children: [{
            id: 21,
            title: 'Universities',
            url: '#'
          }, {
            id: 22,
            title: 'Secondary Schools',
            url: '#'
          }, {
            id: 23,
            title: 'Primary Schools',
            url: '#'
          }, {
            id: 24,
            title: 'Kindergartens',
            url: '#'
          }]
        }, {
          id: 3,
          title: 'Corporates/NGOs',
          url: '#'
        }, {
          id: 4,
          title: 'Individuals/Public',
          url: '#'
        }, {
          id: 5,
          title: 'African/Black Community',
          url: '#'
        }, {
          id: 6,
          title: 'Merchandise',
          url: '/fashion-items'
        }, {
          id: 7,
          title: 'Media',
          url: '#'
        }, {
          id: 8,
          title: 'Team',
          url: '#'
        }]);
      }
    }
    fetchMenu();
  }, []);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleSubmenu = (id: number) => {
    setActiveSubmenu(activeSubmenu === id ? null : id);
  };
  return <header className="bg-white shadow-sm">
      <div className="bg-gray-900 text-white py-2">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm">
          <div className="flex flex-wrap justify-center md:justify-start mb-2 md:mb-0">
            <a href="https://g.page/africa-center-hong-kong?share" className="mr-4 hover:text-blue-300">
              Africa Center Hong Kong, 8/F, Breakthrough Centre, 191 Woosung
              Street, Jordan, Hong Kong
            </a>
            <a href="https://wa.me/85292606185" className="mr-4 hover:text-blue-300">
              +852 9260 6185
            </a>
            <a href="mailto:africacenter.hongkong@gmail.com" className="hover:text-blue-300">
              africacenter.hongkong@gmail.com
            </a>
          </div>
          <div className="flex space-x-4">
            <a href="https://www.facebook.com/africacenterhk/" aria-label="Facebook" className="hover:text-blue-400">
              <FacebookIcon size={18} />
            </a>
            <a href="https://www.instagram.com/africacenterhk/" aria-label="Instagram" className="hover:text-pink-400">
              <InstagramIcon size={18} />
            </a>
            <a href="https://www.youtube.com/channel/UChqRCGRu8yYoNfdZ7vfhARA/" aria-label="YouTube" className="hover:text-red-500">
              <YoutubeIcon size={18} />
            </a>
            <a href="https://www.linkedin.com/company/africa-center-hong-kong/" aria-label="LinkedIn" className="hover:text-blue-600">
              <LinkedinIcon size={18} />
            </a>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center">
            <img src="https://www.africacenterhk.com/wp-content/uploads/2021/02/africacenterlogo-small.png" alt="Africa Center Hong Kong" className="h-12 mr-3" />
            <span className="hidden md:block text-xl font-bold text-gray-800">
              Africa Center Hong Kong
            </span>
          </Link>
          {/* Mobile menu button */}
          <button className="md:hidden focus:outline-none" onClick={toggleMenu} aria-label="Toggle menu">
            {isMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
          {/* Desktop navigation */}
          <nav className="hidden md:flex space-x-6">
            {menuItems.map(item => <div key={item.id} className="relative group">
                <Link to={item.url.replace(/^https?:\/\/[^/]+/, '')} // Convert full URLs to relative paths
            className="text-gray-700 hover:text-blue-600 font-medium transition-colors" onClick={item.children ? e => {
              e.preventDefault();
              toggleSubmenu(item.id);
            } : undefined}>
                  {item.title}
                  {item.children && <span className="ml-1">▼</span>}
                </Link>
                {item.children && <div className="absolute left-0 mt-2 w-64 bg-white rounded-md shadow-lg z-20 hidden group-hover:block">
                    <div className="py-2">
                      {item.children.map(child => <Link key={child.id} to={child.url.replace(/^https?:\/\/[^/]+/, '')} className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600">
                          {child.title}
                        </Link>)}
                    </div>
                  </div>}
              </div>)}
          </nav>
        </div>
        {/* Mobile navigation */}
        {isMenuOpen && <nav className="md:hidden mt-4 space-y-2 border-t pt-4">
            {menuItems.map(item => <div key={item.id}>
                <div className="flex justify-between items-center">
                  <Link to={item.children ? '#' : item.url.replace(/^https?:\/\/[^/]+/, '')} className="block py-2 text-gray-700 hover:text-blue-600 font-medium" onClick={item.children ? e => {
              e.preventDefault();
              toggleSubmenu(item.id);
            } : () => setIsMenuOpen(false)}>
                    {item.title}
                  </Link>
                  {item.children && <button onClick={() => toggleSubmenu(item.id)} className="p-2 text-gray-500">
                      {activeSubmenu === item.id ? '▲' : '▼'}
                    </button>}
                </div>
                {item.children && activeSubmenu === item.id && <div className="pl-4 border-l-2 border-gray-200 ml-4 mt-1 mb-2">
                    {item.children.map(child => <Link key={child.id} to={child.url.replace(/^https?:\/\/[^/]+/, '')} className="block py-2 text-gray-600 hover:text-blue-600" onClick={() => setIsMenuOpen(false)}>
                        {child.title}
                      </Link>)}
                  </div>}
              </div>)}
          </nav>}
      </div>
    </header>;
}