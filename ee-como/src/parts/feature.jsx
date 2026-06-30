import React, { useState, useEffect } from 'react';

const Feature = () => {
    const [products, setProducts] = useState([]);

    // Fetch products from backend
    const getProduct = async () => {
        const res = await fetch('/api/product');
        const json = await res.json();

        setProducts(json);   // backend sends array directly
    };

    useEffect(() => {
        getProduct();
    }, []);

    const getdata = () => {
        console.log('user clicked')
    }

    const getdata2 = () => {
        console.log("user added into favorite")
    }

    return (
        <div className=''>
            <nav className='flex items-center justify-between pr-10'>
                <div>
                    <h3 className='label flex mt-5 ml-10'>
                        <img src="../src/assets/icons/leaf.png" className='w-4 mr-5' />
                        Our Top Picks
                    </h3>

                    <div className='flex gap-2 ml-10'>
                        <h3 className='text-[30px] font-[cursive] text-[#572c15]'>Featured</h3>
                        <h3 className='text-[30px] font-[cursive] text-green-600'>Products</h3>
                    </div>

                    <h3 className='ml-10 text-gray-600'>
                        Carefully selected premium nuts for your healthy lifestyle
                    </h3>
                </div>

                <div className='flex gap-5'>
                    <button className='w-8 h-8 shadow-lg/30 flex items-center justify-center rounded-full border-[#572c15] cursor-pointer hover:opacity-[0.8] hover:bg-cyan-200 transition'><img src="../src/assets/icons/previous.svg" className='w-4 opacity-[0.5]'/></button>
                    <button className='w-8 h-8 shadow-lg/30 flex items-center justify-center rounded-full border-[#572c15] cursor-pointer hover:opacity-[0.8] hover:bg-cyan-200 transition'><img src="../src/assets/icons/next.svg" className='w-4 opacity-[0.5]'/></button>
                </div>
            </nav>

            {/* Product List */}
            <div className='flex Feature-List items-center gap-3 justify-center mt-8'>
                    {products.length > 0 ? (
                        products.map((item, index) => (
                            <div key={index} className="p-4 rounded-lg shadow-lg/20 w-[320px] mb-3 cursor-pointer transition h-70">
                                
                                <div className='flex justify-center'>
                                    <img src={item.Image} className="w-25"/>
                                    <img onClick={getdata2} src="../src/assets/icons/heart.svg" className='w-6 h-6 mr-[-80px] ml-[70px] mt-[-10px]'/>
                                </div>
                                
                                <h3 className="text-lg font-semibold">{item.Product}</h3>
                                <p className="text-gray-600">{item.Text}</p>
                                <span className="text-yellow-600">⭐ {item.Rate}</span>
                                
                                <div className='flex items-center justify-between mt-10'>
                                    <p className="text-green-700 font-bold">${item.Price}</p>
                                    <button onClick={getdata} className='bg-green-600 p-2 rounded-[10px] flex gap-2 text-[#fff] cursor-pointer active:scale-[0.9] transition'> <img src="../src/assets/icons/cart.svg" className='w-4'/>Add To Cart</button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p>Loading.....</p>
                    )}
                </div>
            </div>
        
    );
};

export default Feature;