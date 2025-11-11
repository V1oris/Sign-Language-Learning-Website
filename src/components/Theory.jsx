import data from '../data/signs.json'

console.log(data);

function Theory(){
 
    const listItems = data.map(sign => 
        <li key={sign.sign} className="flex flex-col items-center w-50 aspect-square shadow-md py-2 px-2 rounded-sm">
            <img src={sign.image_path} height="200" width="200" className='select-none aspect-square' alt="" />
            <h3 className="font-bold text-2xl">{sign.sign}</h3>
        </li>
    );
    
    return (
        <>
            <div className='px-50 py-10 flex h-auto w-auto flex-col items-center gap-10'>
                <h2 className='font-normal text-4xl'>English Sign Language Alphabet</h2>
                <ul className="flex flex-wrap gap-10 justify-center">
                    {listItems}
                </ul>
            </div>
        </>
    );
}

export default Theory;