import React from 'react';
import DropDown from '../hooks/dropdown.jsx';
import Logo from '../parts/logo.jsx';
import Account from '../parts/Account.jsx';
import Featurelist from '../parts/feature.jsx';
import Categories from '../parts/categories.jsx';

const home = () => {
    return(
        <div className='homepage'>
            <nav className='sticky top-0 z-50 menubar flex h-[80px] bg-white/30 backdrop-blur-lg items-center justify-between shadow-lg'>

                <Logo />

                <ul className='menuitmes flex gap-2'>
                    <a href="Home"><li>Home</li></a>
                    <a href="About-Us"><li>About Us</li></a>
                    <a href="Products"><li>Products</li></a>
                    <DropDown />
                    <a href="Health-Benefits"><li>Health Benefits</li></a>
                    <a href="Contact"><li>Contact</li></a>
                    <Account />
                </ul>

            </nav>

            <div className='flex h-155 bg-[url(../src/assets/background.png)] bg-bottom-left bg-no-repeat'>

                <section className='w-[50%] '>
                    <p className='first-sentence ml-5'> <img src="../src/assets/icons/leaf.png" className='w-4 mr-5' />Pure Nutrition, Naturally</p>
                    <h3 className='second-sentence'>Premium Nuts</h3>
                    <h3 className='third-sentence'>For a Healthier You</h3>
                    <p className='fourth-sentence'>Handpicked, roasted to perfection,and packed with essential nutrients to fuel your day.</p>

                    <div className='infor flex justify-content items-center mt-15'>
                        <div className='infor overflow-hidden w-140 ml-40 '>
                            <div className='infor-track flex'>
                                
                                <ul className='aligment flex items-center justify-center gap-[1em]'>
                                    <li>
                                        <img src="../src/assets/icons/leaf.png" alt="" />
                                        <p>100% Natural</p>
                                        <span>No additives</span>
                                    </li>
                                    <li>
                                        <img src="../src/assets/icons/heart.png" alt="" />
                                        <p>Heart Healthy</p>
                                        <span>Good for you heart</span>
                                    </li>
                                    <li>
                                        <img src="../src/assets/icons/body.png" alt="" />
                                        <p>Rich in protein</p>
                                        <span>Builds strength</span>
                                    </li>
                                    <li>
                                        <img src="../src/assets/icons/defence.png" alt="" />
                                        <p>Boots Immunity</p>
                                        <span>Stronger you</span>
                                    </li>
                                </ul>

                                {/* DUPLICATE LIST */}
                                <ul aria-hidden className='aligment flex items-center justify-center gap-[1em]'>
                                    <li>
                                        <img src="../src/assets/icons/leaf.png" alt="" />
                                        <p>100% Natural</p>
                                        <span>No additives</span>
                                    </li>
                                    <li>
                                        <img src="../src/assets/icons/heart.png" alt="" />
                                        <p>Heart Healthy</p>
                                        <span>Good for you heart</span>
                                    </li>
                                    <li>
                                        <img src="../src/assets/icons/body.png" alt="" />
                                        <p>Rich in protein</p>
                                        <span>Builds strength</span>
                                    </li>
                                    <li>
                                        <img src="../src/assets/icons/defence.png" alt="" />
                                        <p>Boots Immunity</p>
                                        <span>Stronger you</span>
                                    </li>
                                </ul>

                            </div>
                        </div>
                    </div>

                    <div className='pl-30 mt-20 flex items-center'>
                        <a href="Shop"><button className='shop-btn flex bg-[#587034] w-40 h-13 gap-4 items-center font-[cursive] justify-center rounded-[10px] text-[#fff]'>Shop Now <img src="../src/assets/icons/next.png" className='w-4'/></button></a>

                        <div className='delivery-btn w-60 h-13 flex items-center  ml-10 bg-white/40 backdrop-[blur(10px)] shadow-lg/30 pl-3 rounded-[10px]'>
                            <img src="../src/assets/icons/car.png" className='w-8'/>

                            <div className='ml-4'>
                                <p className='text-green-500 font-[cursive]'>Free Shipping</p>
                                <span className='text-[gray] text-[13px]'>On Order above 20,000mmk</span>
                            </div>
                        </div>
                    </div>
                </section>
                
                <section className='section1 w-[50%]'>
                    <img src="../src/assets/copyed2.png" alt="" />
                    <img src="../src/assets/copyed.png" alt="" className='mt-50'/>
                    <img src="../src/assets/copyed2.png" alt="" />
                </section>

            </div>

            <div className='h-[200vh]'>
                <Featurelist />
                <Categories />
            </div>
        </div>
    )
};

export default home