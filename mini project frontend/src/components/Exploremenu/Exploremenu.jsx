import React from 'react'
import './Exploremenu.css'
import { menu_list } from '../../assets/assets'

const Exploremenu = ({category,setCategory}) => {
  return (
    <div className='exploremenu'>
        <h2>Explore Packages</h2>
        <div className="exploremenu-list">
            {menu_list.map((item,index)=>{
                return(
                    <div onClick={()=>setCategory(pre=>pre===item.menu_name?"All":item.menu_name)} key={index} className="explore-item">
                        <img className={category===item.menu_name?"active":""}src={item.menu_image} alt=''/>
                        <p>{item.menu_name}</p>
                    </div>
                )
            })}
        </div>
    </div>
  )
}

export default Exploremenu