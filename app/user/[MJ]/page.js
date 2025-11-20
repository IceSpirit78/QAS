 export default async function BlogId({params}) {
    const {MJ} = await params
    
  return (
    <>
      <div>
        Hello {MJ} !!
      </div>
    </>
  );
}