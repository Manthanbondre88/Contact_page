
import Frame from '../assets/Frame.png'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between '>
        <img className='w-30 h-20 'src={Frame} ></img>
        <div className='flex gap-8 mr-20'>
          <h1 className='text-black font-semibold text-sm font-serif'>Home </h1>
          <h1 className='text-black font-semibold text-sm font-serif'>About Us</h1>
          <h1 className='text-black font-semibold text-sm font-serif'>Menu</h1>
          <h1 className='text-black font-semibold text-sm font-serif'>Blogs</h1>
        </div>
    </div>
  )
}

export default Navbar