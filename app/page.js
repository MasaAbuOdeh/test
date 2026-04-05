import Image from "next/image";
import Link from "next/link";
import { addEvent } from "./actoin";
async function getEvents(){
  const res = await fetch("https://jsonplaceholder.typicode.com/posts",{
    next:{tags:["events"]}
  })

  return res.json()
}

export default async function Home() {
  const events = await getEvents();


  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <form action={addEvent}>
      <input name="title" placeholder="eventTitle"></input>
      <button type="submit">Add event</button>

      </form>
      <h1>Events :</h1>
      {events.slice(0,5).map((event)=>(
        <li key={event.id}>
          <Link href={`/events/${event.id}`}>
          {event.title}
          </Link>

        </li>

      ))}
      
    </div>
  );
}
