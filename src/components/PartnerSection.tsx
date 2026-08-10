const partner =[
   "NOKIA",
   "TECHNO",
   "INFINIX",
   "VIVO",
   "MOTOROLA"
];

const PartnerSection =()=>{
    return(
                <section className="bg-primary py-15">
                        <div className="text-center mb-6">
                            <p className="text-xl font-bold">Trusted Partners</p>
                    </div>
                          {/* grid layout */}
                    <div className="grid lg:grid-cols-5 sm:grid-cols-2 p-5 gap-8 ">
                        {partner.map((partner, index)=>(
                            <div
                            key={index}
                            className="flex flex-col items-center bg-gray-200 rounded-lg">
                                {partner}
                            </div>
                        ))}

                    </div>
                </section>
    )
}
export default PartnerSection;