import { useEffect, useState } from "react";
import New from "./components/global/New";


function App() {

  const [newData, setNewData] = useState([
    {
       author: "Not Found",
    content: "Not Found", // I added content here since your type requires it
    description: "Not Found",
    publishedAt: "Not Found",
    source: { name: "Not Found" },
    title: "Not Found",
    urlToImage: "Not Found"
    },

  ]);

const handleApi = async () => {
  const res = await fetch(`https://newsapi.org/v2/everything?q=bitcoin&apiKey=42f6e18829ec4fef97d4ceb250a402ff`);
  const getData = await res.json();

  if(!getData) return alert("Error");
  setNewData(getData.articles);
};



useEffect(() => {
  handleApi();
}, [] );
  return (
    
    <div>
      <h1 className="text-3xl font-bold underline text-center">News</h1>
    <div className="grid grid-cols-3 gap-2">
  
  
    {newData.map((item, index) => (
      <New
        key={index}
        author={item.author}
        content={item.content}
        description={item.description}
        publishedAt={item.publishedAt}
        source={item.source}
        title={item.title}
        urlToImage={item.urlToImage}
      />
    ))}
  

    </div>
    </div>
  )
}

export default App;