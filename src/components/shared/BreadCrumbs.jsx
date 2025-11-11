import { FaChevronRight } from 'react-icons/fa6';
import { Link, useLocation } from 'react-router-dom';

export default function BreadCrumbs() {
  const { pathname } = useLocation();

  return (
    <div className={'flex items-center text-gray-200 space-x-2 capitalize'}>
      <Link to='/' className={'text-sm'}>
        <span className={'text-sm'}>Home</span>
      </Link>
      <span>
        <FaChevronRight />
      </span>
      <Link to={pathname} className={'text-sm'}>
        <span className={'text-sm '}>
          {pathname.split('/').at(1).replace(/-/g, ' ')}
        </span>
      </Link>
    </div>
  );
}
