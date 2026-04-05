async function getEvent(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  return res.json();
}

export default async function EventDetails({params}){
    const {id} = await params;
    const event = await getEvent(id);
    return (
    <div>
      <h1>{event.title}</h1>
      <p>{event.body}</p>
    </div>
  );

}