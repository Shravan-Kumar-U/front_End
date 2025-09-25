import axios from 'axios'
import { useEffect, useState } from 'react'
import { BACKEND_URL } from '../../../config';


export function useGetEvent(){
    const[events, setEvents] = useState([]);
    function refresh(){
        try{
            axios.get(`${BACKEND_URL}/volunteer/events`).then((response) => {
            const rawEvents = response.data.events || [];
            const formattedEvents = rawEvents.map(ev => ({
                _id: ev._id,
                name: ev.name,
                description: ev.description,
                date: ev.date,
                location: ev.location,
                duration: ev.duration || "N/A",
                category: ev.category || "General",
                creatorId: ev.creatorId,
                __v: ev.__v
            }));
            setEvents(formattedEvents)
            //console.log({response: formattedEvents});
        })
        }catch(err){
            console.error("Error fetching events:", err);
        }
        
    }
    //console.log("events:", events);
    

    useEffect(() => {
        refresh();
        const interval = setInterval(() => {
            refresh();
        }, 1000 * 1000)

        return () => {
            clearInterval(interval);
        }
    }, [])

    return events
}