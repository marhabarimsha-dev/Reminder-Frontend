import React, { useEffect } from 'react'

export default function Container({ children }) {
    return (
        <div className='bg-slate-100'>
            <div className=' mt-14 pb-4 mx-3 pt-4 '>
                <div>
                    {children}
                </div>
            </div>
        </div>
    )

}