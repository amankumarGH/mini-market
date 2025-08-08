import React from 'react'
import CategorySideBar from './CategorySideBar'


const Category = () => {
  return (
    <div className='flex'>
      <CategorySideBar/>
      <div>rest of the sidebar or category</div>
    </div>
  )
}

export default Category