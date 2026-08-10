import {Link, useLocation} from "react-router-dom";
import { Building2 } from "lucide-react";
import Services from "@/assets/Components/Pages/Services";

const Footer =()=>{
    const currentYear = new Date ().getFullYear(); 

const footerLinks= {
    Services:[
           {label:"Business Name Registration",href: "/services"},
           {label:"Company Registration",href: "/services"},
           {label:"NGO Registration",href: "/services"},
           {label:"Facebook Ads Management", href: "/services"},
           {label:"Digital Profiling", href: "/services"},
    ],
    company: [
        {label:"About us", href:"/about"},
        {label:"Contact", href:"/contact"},
        {label:"Our service", href:"/service"},
        ],

    support: [
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/" },
      { label: "Privacy Policy", href: "/" },
      { label: "Terms of Service", href: "/" },
    ],
};

return(
    <footer className="bg-green-500 text-white">
        <div className="section-footer py-16">
            <div className="grid lg:grid-cols-4 sm:grid-cols-2 gap-12 ">
                {/* brand */}
                <div className="space-y-6">
                    <Link to= "/services" className="flex gap-3 items-center">
                    <div className="w-24 h-20 rounded-lg gradient-accent flex items-center justify-center">
                        <span className="text-blue-900 font-bold text-xl">JK</span>
                    </div>
                    <div className="flex  flex-col items-center justify-between">
                        <span className="text-cream font-bold text-xl hidden sm:block"> JOHNKAY </span>
                        <span className="text-xl font-bold">CONSULTANT</span>
                        </div>
                    </Link>
                    <p className="text-sm">Your trusted partner in business registration, ngo registration, facebook ads, company registration, and all other digital profiling since <b>2024</b>.</p>
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-xl items-center justify-center flex
                       ">
                         <Building2 className="w-8 h-8"/>
                       </div>
                       <div className="text-xl">
                        <div className="font-semi-bold">Professional services</div>
                        </div> 
                    </div>
                    </div>

                    {/* SERVICES SECTION */}
                    <div>
                        <h4 className="font-bold text-xl mb-4">Services</h4>
                        <ul className="space-y-3">
                            {footerLinks.Services.map((link)=> (
                                <li
                                    key={link.label}
                                    >
                                <a href={link.href}>
                                    {link.label}
                                </a>
                                </li>
                            ))}
                        </ul>
                        </div>

                        {/* Company Section */}
                        <div>
                            <h4 className="font-bold text-xl mb-4">Company</h4>
                           <ul className="space-y-3">
                            {footerLinks.company.map((index)=>(
                                <li
                                key={index.label}>
                                     <a className="hover:underline text-amber-700" href={index.href}>
                                   
                                         {index.label}
                                       
                                    </a>
                                     </li>
                            ))}
                                </ul>
                        </div>

                        {/* {Support section} */}
                        <div>
                        <h4 className="font-bold text-xl mb-4">Support</h4>
                        <ul className="space-y-3">
                            {footerLinks.support.map((index)=>(
                                <li 
                                 key={index.label}>
                                    <a className="hover:underline text-blue-800" href={index.href}>
                                        {index.label}
                                    </a>

                                </li>
                            ))}

                        </ul>
                            </div>
                </div>

                                {/* buttom bar */}
                    <div className="border-t mt-12 border-cream/10 pt-8 flex flex-col sm: flex-row justify-between items-center gap-4">
                        <p className="text-sm">
                             © 2025 Johnkay consultant. All rights reserved.
                        </p>
                    <div className="flex items-center gap-6">
            <a href="#" className="text-cream/60 hover:text-amber transition-colors text-sm">
              LinkedIn
            </a>
            <a href="#" className="text-cream/60 hover:text-amber transition-colors text-sm">
              Twitter
            </a>
            <a href="#" className="text-cream/60 hover:text-amber transition-colors text-sm">
              Facebook
            </a>
          </div>
                    </div>

                         






            </div>
</footer>



);
};
export default Footer;