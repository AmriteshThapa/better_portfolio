import { words } from "../constants"
import Button from "../components/button" // 1. Capitalized Button import

// 2. Capitalized 'Hero'
const Hero = () => {
  return (
    <section id='hero' className='relative overflow-hidden'>
      <div className='absolute top-0 left-0 z-10'>
        <img src="/images/bgimage.png" alt="background" />
      </div>
      <div className='hero-layout'>

        {/* {left hero content} */}
        <header className='flex flex-col justify-center md:w-full w-screen md:px-20 px-5'>
          <div className='flex flex-col gap-7'>
            <div className='hero-text'>
              <h1>Shaping 
                <span className="slide">
                  <span className="wrapper">
                    {words.map((word)=>(
                      <span key={word.text} className="flex items-center md:gap-3 gap-1 pb-2">
                        <img src={word.imgPath} 
                        alt={word.text}
                        className="xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-white-50" />
                        <span>{word.text}</span>
                      </span>
                    ))}
                  </span>
                </span>
              </h1>
              <h1>Into Real Projects</h1>
              <h1>That Deliver Results</h1>
              {/* Fixed typo: md:test-xl -> md:text-xl */}
              <p className="text-white-50 md:text-xl relative z-10 pointer-events-none">Hi, I'm Amritesh Thapa — an aspiring Full-Stack Web Developer and AI enthusiast passionate about creating modern, responsive, and high-performance web experiences. I enjoy transforming ideas into visually engaging, functional websites using HTML, CSS, JavaScript, PHP, and modern development technologies. I'm constantly learning, exploring AI, and refining my skills to build innovative digital solutions that combine creativity with performance.</p>
              
              {/* 3. Changed to capitalized <Button /> component */}
              <Button
              text="See My Work"
              className="md:w-80 md:h-16 w-60 h-12"
              id="counter"
            />
            </div>
          </div>
        </header>

        {/* {right hero content} */}

      </div>
    </section>
  )
}

// 4. Capitalized 'Hero' export
export default Hero