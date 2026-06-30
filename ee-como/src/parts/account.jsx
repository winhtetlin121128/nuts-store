import React from 'react';

const account = () => {
    return(
        <div className='account flex items-center mr-[20px] gap-4 ml-4'>

            <a href="Search-Items"><img src="../src/assets/icons/search.png"/></a>
            <a href="Cart-Box"><img src="../src/assets/icons/bag.png"/></a>
            <a href="Setting"><img src="../src/assets/icons/settings.png"/></a>

            <div className='w-[40px] h-[40px] rounded-full flex cursor-pointer'></div>
        </div>
    )
}

export default account