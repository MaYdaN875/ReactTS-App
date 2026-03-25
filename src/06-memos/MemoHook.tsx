import { useCallback, useState } from "react";
import { MyTitle } from "./ui/MyTitle"
import { MySubtitle } from "./ui/MySubtitle";

export const MemoHook = () => {

    const [title, setTitle] = useState('MemoHook');
    const [subtitle, setSubtitle] = useState('Subtitulo');

    const handleCallMyAPI = useCallback(() =>{
        console.log('Calling my API...');
    }, [] );
  return (
    <div className="bg-gradient flex flex-col gap-4">
        <MyTitle title={title}/>

        <MySubtitle subtitle={subtitle} callMyAPI={handleCallMyAPI}/>

        <button 
            className="bg-blue-500 text-white p-2 rounded-md cursor-pointer"
            onClick={() => setTitle('Nuevo titulo')}
        >
            Cambiar titulo
        </button>
        <button 
            className="bg-red-500 text-white p-2 rounded-md cursor-pointer"
            onClick={() => setSubtitle('Nuevo subtitulo')}
        >
            Cambiar subtitulo
        </button>
    </div>
  )
}
