import React from 'react'
import { useSelector, useDispatch } from "react-redux";
import Top_categories from '../Components/Top_categories';
import Slider from '../Components/Slider';
import Deals from '../Components/Deals';
import Top_companies from '../Components/Top_companies';
const Home = () => {
    const dispatch = useDispatch();
    const mode = useSelector((state) => state.theme.mode);

    return (
        <div className={`home max-w-8xl mx-auto  shadow-sm relative mt-3 ${mode==='dark'? "dark-mode_800" :"bg-white text-black"} px-6`}>

            <Top_categories/>

            <Slider/>

            <Deals/>

         <Top_companies/>
        </div>
    )
}

export default Home
