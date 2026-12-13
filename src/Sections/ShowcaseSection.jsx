import React, { useRef } from 'react'
import {gsap} from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger)
const ShowcaseSection = () => {
    const sectionRef = useRef(null);
    const Project1Ref = useRef(null);
    const Project2Ref = useRef(null);
    const Project3Ref = useRef(null);

    

    useGSAP(() => {

        const projects= [Project1Ref.current , Project2Ref.current , Project3Ref.current];

    projects.forEach((card, index) => {
        gsap.fromTo(
            card,
            {
                y:50, opacity:0
            },
            {
                y:0,
                opacity:1,
                delay:0.3 *(index + 1),
                scrollTrigger:{
                    trigger: card,
                    strat: 'top bottom-=100'
                }
            }
        )
    })
        gsap.fromTo(
            sectionRef.current,
             { opacity:0}, 
             { opacity:1 , duration:1.5})
    }, []);
  return (
    
    <section id='work' ref ={sectionRef} className='app-showcase'>
        <div className='w-full'>
            <div className="showcaselayout">
             {/* Left */}
             <div className="first-project-wrapper" ref={Project1Ref}>
                <div className="image-wrapper" >
                    <a href="https://scholarly-library.netlify.app/">
                        <img src={`${import.meta.env.BASE_URL}images/project1.png`} alt='Scholarly Library student dashboard'/>
                    </a>
                </div>
                <div className="text-content">
                    <h2>Empowering students with instant <a href="https://scholarly-library.netlify.app/"><span className='cursor-pointer hover:text-[#06336e] hover:text-5xl transition-smooth duration-200 underline' >access</span></a> to books, notes, and previous year questions.</h2>
                    <p className='text-white-50 md:text-xl'>
                        An app built with React, Node Js, & TailwindCSS for a fast, user-friendly experience.
                    </p>
                </div>
             </div>
             {/* Right */} 
             <div className="project-list-wrapper overflow-hidden">
                <div className="project" ref={Project2Ref}>
                    <div className="image-wrapper bg-[#ffefdb]">
                      <img src={`${import.meta.env.BASE_URL}images/project2.png`} alt='BookWise book discovery interface'/>
                    </div>
                    <p className="mt-4 text-sm uppercase tracking-wide text-blue-50">Practice Project</p>
                    <h2>BookWise — Book Discovery UI</h2>
                </div>

                <div className="project" ref={Project3Ref}>
                    <div className="image-wrapper bg-[#ffe7eb]">
                      <img src={`${import.meta.env.BASE_URL}images/project3.png`} alt='YC Directory startup showcase'/>
                    </div>
                    <p className="mt-4 text-sm uppercase tracking-wide text-blue-50">Practice Project</p>
                    <h2>YC Directory — A Startup Showcase</h2>
                </div>
             </div>
            </div>
        </div>
    </section>
  )
}

export default ShowcaseSection