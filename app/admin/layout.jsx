import { assets } from '@/public/Assets/assets';
import SideBar from '@/public/Components/admin/SideBar';
import Image from 'next/image';
import { ToastContainer, toast } from 'react-toastify';
export default function Layout({ children }) {
  return (
    <>
      <div className="flex">
        <ToastContainer theme="dark" />
        <SideBar />
        <div className="flex flex-col w-full">
          <div className="flex items-center justify-between w-full py-3 max-h-[60px] px-12 border-b border-black">
            <h3 className="font-medium">Admin Panel</h3>
            <Image width={40} src={assets.profile_icon} alt="" />
          </div>
          {children}
        </div>
      </div>
    </>
  );
}
