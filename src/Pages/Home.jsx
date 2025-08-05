
import { useState } from 'react'
import NavBarHomePage from '../Components/Navbar'
import HeadPoster from '../Components/HeadPoster'
import Prodects from '../Components/Prodects'
import SecOffer from '../Components/SecOffer'
import SectionProdects from '../Components/SectionProdects'
import ElectronicsOnDiplay from '../Components/ElectronicsOnDiplay'
import BusinessCard from '../Components/BusinessCard'
import Brands from '../Components/Brands'
import ReviewEveryone from '../Components/ReviewEveryone'
import ContactUs from '../Components/ContactUs'
import Subscribe from '../Components/Subscribe'
import Footer from '../Components/Footer'

function Home() {
    const[item,setitem]=useState([{id:1,name:'AIR CONDITIONER',image:'electronic-store-category-image-06.jpg'},
        {id:2,name:'AUDIO & VIDEO',image:'electronic-store-category-image-08.jpg'},
        {id:3,name:'GADGETS',image:'electronic-store-category-image-02.jpg'},
        {id:4,name:'HOME APPLIANCES',image:'electronic-store-category-image-07.jpg'},
        {id:5,name:'KITCHEN APPLIANCES',image:'electronic-store-category-image-05.jpg'},
        {id:6,name:'PCs & LAPTOP',image:'electronic-store-category-image-03.jpg'},
        {id:7,name:'REFRIGERATOR',image:'electronic-store-category-image-04.jpg'},
        {id:8,name:'SMART HOME',image:'electronic-store-category-image-01.jpg'}
      ])
      const[image,setimage]=useState(["electronic-store-promotional-banner-2.jpg","electronic-store-promotional-banner-1.jpg","electronic-store-promotional-banner-fwidth-1.jpg","electronic-store-promotional-banner-fwidth-2.jpg"])
  return (
    <div>
    <NavBarHomePage/>
    <HeadPoster/>
    <Prodects/>
    <SecOffer image={image.slice(0,2)}/>
   <SectionProdects item={item} name="Today’s best deal"/>
   <ElectronicsOnDiplay/>
   <SectionProdects item={item.slice(4,8)} name="Audio & Video"/>
   <SectionProdects item={item.slice(0,4)} name="Home appliances"/>
   <SectionProdects item={item.slice(3,7)} name="Air conditioner"/>
   <SecOffer image={[image[2]]}/>
   <SectionProdects item={item.slice(0,4)} name="Kitchen appliances"/>
   <SectionProdects item={item.slice(4,8)} name="Refrigerator"/>
   <SecOffer image={image.slice(3)}/>
   <SectionProdects item={item.slice(3,7)} name="PCs & Laptop"/>
   <SectionProdects item={item.slice(0,4)} name="Gadget"/>
   <BusinessCard/>
   <Brands/>
   <ReviewEveryone/>
   <ContactUs/>
   <Subscribe/>
   <Footer/>


    </div>
  )
}

export default Home
