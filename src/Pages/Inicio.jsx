import React from "react";

const Inicio = () => {

  return (
    <>
        {/* Productos */}
        <h2 className="text-3xl font-bold text-center text-[#0D1321] mb-8 decoration-[#748CAB] decoration-4">Productos</h2>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-2">
            {/* Mas vendidos */}
            <div>
                <h3 className="text-xl font-semibold text-center text-[#1D2D44] pb-3 border-b-2 border-[#3E5C76] mb-4">Mas vendidos</h3>
                <div className="pb-4">
                    <div className="bg-green-600 text-white rounded-lg shadow-md overflow-hidden">
                        <div className="p-4 flex justify-between items-center">
                            <div className='pl-2'>
                                <h3 className="text-3xl font-bold">{'120'}</h3>
                                <p className="text-sm uppercase text-white opacity-80">Queso Oaxaca</p>
                            </div>
                            <div className="text-6xl opacity-30"> 
                            {'kg'}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="pb-4">
                    <div className="bg-yellow-600 text-white rounded-lg shadow-md overflow-hidden">
                        <div className="p-4 flex justify-between items-center">
                            <div className='pl-2'>
                                <h3 className="text-3xl font-bold">{'100'}</h3>
                                <p className="text-sm uppercase text-white opacity-80">Queso Panela</p>
                            </div>
                            <div className="text-6xl opacity-30"> 
                            {'kg'}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="pb-4">
                    <div className="bg-brown-600 text-white rounded-lg shadow-md overflow-hidden">
                        <div className="p-4 flex justify-between items-center">
                            <div className='pl-2'>
                                <h3 className="text-3xl font-bold">{'110'}</h3>
                                <p className="text-sm uppercase text-white opacity-80">Queso Parmesano</p>
                            </div>
                            <div className="text-6xl opacity-30"> 
                            {'kg'}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Casi se acaban */}
            <div>
                <h3 className="text-xl font-semibold text-center text-[#1D2D44] pb-3 border-b-2 border-[#3E5C76] mb-4">Casi por acabar</h3>
                <div className="pb-4">
                    <div className="bg-beige-600 text-white rounded-lg shadow-md overflow-hidden">
                        <div className="p-4 flex justify-between items-center">
                            <div className='pl-2'>
                                <h3 className="text-3xl font-bold">{'5'}</h3>
                                <p className="text-sm uppercase text-white opacity-80">Yakult</p>
                            </div>
                            <div className="text-6xl opacity-30"> 
                            {'pz'}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="pb-4">
                    <div className="bg-lime-600 text-white rounded-lg shadow-md overflow-hidden">
                        <div className="p-4 flex justify-between items-center">
                            <div className='pl-2'>
                                <h3 className="text-3xl font-bold">{'10'}</h3>
                                <p className="text-sm uppercase text-white opacity-80">Crema 500ml</p>
                            </div>
                            <div className="text-6xl opacity-30"> 
                            {'pz'}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="pb-4">
                    <div className="bg-sky-600 text-white rounded-lg shadow-md overflow-hidden">
                        <div className="p-4 flex justify-between items-center">
                            <div className='pl-2'>
                                <h3 className="text-3xl font-bold">{'1'}</h3>
                                <p className="text-sm uppercase text-white opacity-80">Jamon FUD</p>
                            </div>
                            <div className="text-6xl opacity-30"> 
                            {'kg'}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
  );
};

export default Inicio;
