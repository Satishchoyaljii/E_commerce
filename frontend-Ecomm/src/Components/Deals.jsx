import React from 'react'
import Smart_phones from './Deals/Smart_phones'
import Appliance from './Deals/Appliance'
import Accessories from './Deals/Accessories'
const Deals = () => {
  return (
    <div className='main_deals  mx-auto px-8 mt-5'>
      <Smart_phones/>
      <Appliance/>
      <Accessories/>
    </div>
  )
}

export default Deals
