import BlogList from '@/public/Components/BlogList';
import Footer from '@/public/Components/Footer';
import Header from '@/public/Components/Header';
import { ToastContainer } from 'react-toastify';
export default function Home() {
  return (
    <>
      <ToastContainer theme="dark" />
      <Header />
      <BlogList />
      <Footer />
    </>
  );
}
