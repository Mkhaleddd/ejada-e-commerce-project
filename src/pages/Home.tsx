import Newsletter from '../components/NewsLetter'
import Banner from '../components/Banner'
import Branding from '../components/Branding'
import NewArrivals from '../components/NewArrivals'
import TopPicks from '../components/TopPicks'
import Footer from '../components/Footer/Footer'
import Testimonials from '../components/Testimonial/Testimonial'
import Catogeries from "../components/Categories"


const Home = () => {
  return (
    <>
    <main className='overflow-hidden'>
       <Banner />
      <Branding />
      <NewArrivals />
      <TopPicks />
      <Catogeries />
      <Testimonials />
      <div
        className="position-relative "
        style={{ marginTop: "8em" }}
      >
        <Newsletter />
        <Footer />
      </div>
    </main>
    </>
  )
}

export default Home