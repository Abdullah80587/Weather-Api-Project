import ApiModule from "./components/ApiModule";

function App() {
  return (
    <>
      <ApiModule />
    </>
  );
}

export default App;

// import { useEffect, useState } from "react";
// import { getWeather } from "./api";
// import ApiModule from "./components/ApiModule";
// import PostCard from "./components/PostCard";

// const App = () => {
//   const [data, setData] = useState(null);
//   useEffect(() => {
//     getP().then((posts) => setData(posts));
//   }, []);

//   return (
//     <>
//       <ApiModule />
//       <div className="App">
//         {data ? (
//           data.map((e) => <PostCard title={e.title} body={e.body} id={e.id} />)
//         ) : (
//           <p>No data</p>
//         )}
//       </div>
//     </>
//   );
// };

// export default App;
