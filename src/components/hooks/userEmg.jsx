import axios from 'axios'
import { useEffect, useState } from 'react'
import { BACKEND_URL } from '../../../config';


export function useEmg(){
    const[emgergencies, setemgergency] = useState([]);
    function refresh(){
        try{
            axios.get(`${BACKEND_URL}/volunteer/emergency`).then((response) => {
                //console.log("Emg:",response.data.emergency);
                
            const rawEmgs = response.data.emergency || [];
            const formattedEvents = rawEmgs.map(ev => ({
                _id: ev._id,
                title: ev.title,
                necessity: ev.necessity,
                date: ev.date,
                location: ev.location,
                emgContact: ev.emgContact,
                __v: ev.__v
            }));
            setemgergency(formattedEvents)
            //console.log("Helloworld:    ",formattedEvents);
            
        })
        }catch(err){
            console.error("Error fetching events:", err);
        }
        
    }
   console.log("Emg:", emgergencies);
   
    

    useEffect(() => {
        refresh();
        const interval = setInterval(() => {
            refresh();
        }, 100 * 1000)

        return () => {
            clearInterval(interval);
        }
    }, [])

    return emgergencies;
}