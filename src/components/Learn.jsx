import React, { useEffect } from 'react';
import Webcam from "react-webcam";

function Learn() {
    console.log("Hello");

    useEffect(() => {
        const script = document.createElement('script');
        script.src='src/components/webCam.js';
        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
        }
    }, []);
    
    return (
        <> 
            <div className='flex flex-col items-center py-5 gap-10'>
                <h2 className='font-normal text-5xl'>Prepare to learn new signs!</h2>
                <Webcam
                    audio={false}
                    className='w-225 rounded-xl'
                />
            </div>
        </>
    );
}

export default Learn;