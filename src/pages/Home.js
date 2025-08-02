import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import Newsletter from '../components/NewsLetter';
import Banner from '../components/Banner';
import Branding from '../components/Branding';
import NewArrivals from '../components/NewArrivals';
import TopPicks from '../components/TopPicks';
import Footer from '../components/Footer/Footer';
import Testimonials from '../components/Testimonial/Testimonial';
import Catogeries from "../components/Categories";
const Home = () => {
    return (_jsx(_Fragment, { children: _jsxs("main", { className: 'overflow-hidden', children: [_jsx(Banner, {}), _jsx(Branding, {}), _jsx(NewArrivals, {}), _jsx(TopPicks, {}), _jsx(Catogeries, {}), _jsx(Testimonials, {}), _jsxs("div", { className: "position-relative ", style: { marginTop: "8em" }, children: [_jsx(Newsletter, {}), _jsx(Footer, {})] })] }) }));
};
export default Home;
