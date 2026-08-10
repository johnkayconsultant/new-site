// import { Link } from "react-router-dom";
// import Button from "./ui/Button";
// import { ArrowRight, Calendar, User, Clock } from "lucide-react";
import AB from "../assets/AB.png";
import ABC from "../assets/ABC.png";
import ABCD  from "../assets/ABCD.png";
import { Calendar } from "lucide-react";
import { Clock } from "lucide-react";

const Blog=[
   {
  id: "1",
  slug: "BUSINESS REGISTRATION",
  title: "REGISTER YOUR BUSINESS NAME",
  excerpt: "Best practices for ensuring product quality and reliability in electronics manufacturing, from component selection to final testing.",
  image: AB,
  author: "JOHNKAY",
  date: "8 DECEMBER, 2019",
   readTime: "8 minutes ago",
  category: "CAC",
    },

    { 
        id:"2",
        slug:"COMPANY REGISTRATION",
        title:"REGISTER YOUR COMPANY WITH US",
        excerpt:"Prepare your commercial property for winter with this comprehensive maintenance checklist covering HVAC, plumbing, and structural concerns.",
        image: ABC,
        author:"JOHN TEE",
        date:"10 DECEMBER, 2018",
         readTime: "8 minutes ago",
        category:"COMPANY",
    },

    { 
        id:"3",
        slug:"NGO REGISTRATION",
        title:"REGISTER YOUR NGO",
        excerpt:"Explore how smart building technologies can optimize energy usage, enhance security, and improve occupant comfort in commercial spaces.",
        image:ABCD,
        author:"TORPY JAY",
        date:"12 DECEMBER, 2018",
        readTime: "8 minutes ago",
        category:"NGO",
    },
];

const BlogSection =()=> {
    return(
       <section id="Blog" className="py-20 bg-background">
            <div className="mx-auto px-4 sm:px-6 lg:px-6">
                    {/* head section */}
                <div className="text-center">
                    <span className="rounded-full bg-blue-400 font-bold mb-4">LATEST INSIGHT</span>
                    <h2 className="mb-4 sm:text-3xl md:text-4xl lg:text-5xl text-foreground">WELCOME TO JOHNKAY CAC REGISTRATION</h2>
                    <p className="mx-auto max-w-2xl ">
                            Stay informed with the latest trends, best practices, and insights from our team of industry experts.
                    </p>
                </div>
                                  {/* blog grid */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {Blog.map((Blog)=>(
                            <article
                            key={Blog.id}>


                                {/* image */}
                                <div className="relative overflow-hidden aspect-[16/10]">
                                    <img
                                    src= "image"
                                    // alt="title"
                                    className="w-full h-full  object-cover transition-transform duration-500 group-hover:scale-105"/>

                                    <div className="absolute top-4 left-4 ">
                                        <div className="px-4 bg-blue-200 text-primary-foreground text-xs font-semibold rounded-full">
                                            {Blog.category}
                                            </div>
                                        </div>

                                    {/* CONTENT */}
                                    <div className="p-6">
                                        <div className="flex items-center mb-3">
                                            
                                            <span className="flex items-center gap-1">
                                                <Calendar className="w-4 h-4"/>
                                                {Blog.date}</span>
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-4 h-4" />
                                            {Blog.readTime}
                                        </span>
                                        <h3 className="text-xl">{Blog.title}</h3>

                                        </div>

                                    </div>

                                </div>



                            </article>
                        ))}

                    </div>
            </div>


       </section>

    )
}
export default BlogSection;