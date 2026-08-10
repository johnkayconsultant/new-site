import{useState} from "react";
import { MapPin, PhoneCall,Mail, Clock,} from 'lucide-react';
import Header from "@/components/Header";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Button from "@/components/ui/Button";
import Footer from "@/components/Footer";
// import { Toaster } from "@/components/ui/sonner";
// import { Textarea } from "@/components/ui/textarea";
// import { Input } from "@/components/ui/input";
// import { useSonner } from "sonner";




const contactInfo=[
  {
    icon: MapPin,
    title:"Location",
    detail:"suite 15, powa shopping complex ifo, ogun-state",
  },
  {
    icon:PhoneCall,
    title:"Phone Number",
    detail:"[+2349058500368, +2349035224385]",
  },
  {
    icon:Mail,
    title:"Email",
    detail:"johnkayconsultant@gmail.com"
  },
  {
    icon: Clock,
    title: "Business Hours",
    detail:"[ 24hours Services]"
  },

];

const Contact=()=>{
  //  const {toast}= useToast();
   const [FormData, setFormData]= useState({
    name: "",
      email: "",
      phone: "",
      company: "",
      service: "",
      message: "",
    });


    const handleSubmit=(e: React.FormEvent) => {
    e.preventDefault();
    toast ({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "",
      message: "",
    });
  };

    const handleChange= (
          e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>
    )=>{
      setFormData({
        ...FormData,
        [e.target.name]: e.target.value,
      })};

      return(
          
          <div className="min-h-screen bg-secondary">
           <Header/>  
          
            // hero section
                <section className="pt-32 pb-16 bg-blue-600">
                    <div className="section-container">
                        <div className="mx-auto text-center max-w-3xl ">
                            <span>Contact Us</span>
                        <h1 className="text-4xl md:text-5xl sm:text-6xl mb-3 font-bold ">Get In Touch</h1>
                        <p className="text-lg text-white">Ready to start your next project? Reach out to us and let's discuss 
              how we can help your business succeed.</p>
                        </div>
                    </div>
                    </section>
                          {/* contact content */}
                    <div className="py-20 bg-green-400">
                      <div className="grid lg:grid-cols-2 gap-12">
                              {/* contact form */}
                      <div className="bg-card  rounded-2xl p-8 shadow-lg border border-border">
                      <h2 className="font-bold text-2xl mb-4">Send a Message</h2>
                      
                      {/* form requirement */}
                      
                       <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                        <label className="block text-sm font-medium mb-2 ">
                          Fullname*
                        </label>
                        <Input 
                        name="name" 
                        value={FormData.name} 
                         onChange={handleChange}
                         placeholder="johnkay"  
                         required/>
                            </div>

                       {/* Email section */}
                            <div>
                            <label className="block text-sm font-medium mb-2">
                              Email address*
                            </label>
                        <Input 
                            type="email"
                             name="email"
                             value={FormData.email}
                             onChange={handleChange}
                             placeholder="john@gmail.com"
                             />
                             </div>
                             </div>  
                            
                            <div className="grid md:grid-cols-2 gap-4">
                               {/* phone number section */}
                             <div>
                              <label className="font-medium mb-2 text-sm block">
                              Phone Number
                             </label>
                             <Input
                             type="tel"
                             name="phone"
                             value={FormData.phone}
                             onChange={handleChange}
                             placeholder="+234-874-685"/>
                             </div>

                             {/* company section */}
                             <div>
                              <label className="font-medium text-sm block mb-2">
                                company
                              </label>
                              <Input
                                name="company"
                                value={FormData.company}
                                onChange={handleChange}
                                placeholder="SERVICE TO OFFER"/>
                            </div>
                             
                             {/* SERVICE PROVIDED SECTION */}
                             <div>
                              <label className="">
                                OUR SERVICE PROVIDED ARE
                                </label>
                                <select
                                  name="service"
                                 value={FormData.service}
                                 onChange={handleChange}
                                 className="w-full h-10 rounded-md border-input bg-amber-400 px-3">
                                  <option value="">select a service</option>
                                  <option value="Business registration">Business registration</option>
                                  <option value="company registration">company registration</option>
                                  <option value="ngo registration">ngo registration</option>
                                  <option value="facebook ads">facebook ads</option>
                                    </select>
                                 </div>

                                 <div>
                                  <label>your message*

                                  </label>
                                  <Textarea
                                    name="message"
                                    value={FormData.message}
                                    onChange={handleChange}
                                    placeholder="Tell us about your enquiry..."
                                    rows={5}
                                     required/>
                              </div>
                              <div>
                            <button className="py- bg-blue-500 hover:cursor rounded-xl w-full h-12 text-center text-shadow-white">SUBMIT</button>
                              </div>
                              </div>
                      </form>
                      </div>

                       {/* ;       CONTACT INFO */}
                        <div className="space-y-6">
                        <div className="bg-amber-200 rounded-2xl p-8">
                        <p className="mb-8">We're here to help with all your industrial and facility management needs. Reach out through any of the channels below.</p>
                        <div className="space-y-6">
                          {contactInfo.map((info, index)=>(
                            <div key={index} className="flex items-start gap-4"
                             >
                                <info.icon className="w-5 h-5"/>
                                <div>
                                  <h4 className="font-bold mb-2">{info.title}</h4>
                                <p>{info.detail}</p>
                                
                               </div>
                            </div>
                          ))}
                        </div>
                        </div>

                               {/* placeholder mapping  */}
                               <div className="bg-fuchsia-300 rounded-4xl h-64 flex items-center justify-center border">
                                <div className="text-center">
                                  <MapPin className="w-14 h-17 mx-auto mb-2"/>
                                  <p>Interactive map</p>
                                  <p className="text-sm">suite 15,powa shopping complex ifo <br/>ogun-state, Nigeria.</p>
                                </div>

                               </div>
                        </div>

                               

                      </div>
                      </div>
         
           <Footer/>     
         </div> 
        
      
      
      
      );
};
export default Contact;