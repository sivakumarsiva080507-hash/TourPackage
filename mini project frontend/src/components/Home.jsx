import React from 'react'
import Exploremenu from './Exploremenu/Exploremenu'
import Header from './Header/Header'
import Packages from './Packages/Packages'
import Apps from './Apps/Apps'
import { useState } from 'react'
const Home = () => {
    const [category, setCategory] = useState("All");
  return (
    <div>
        <Header />
        <Exploremenu category={category} setCategory={setCategory}/>
        <Packages category={category}/>
        <Apps/>
    </div>
  )
}

export default Home