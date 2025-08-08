// import React, { useEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";
// // import card from "../assets/cards/Cards_data";

// const TitleCards = ({ title, category }) => {
//   const cardRef = useRef();
//   const [cards, setCards] = useState([]);

//   useEffect(() => {
//     const fetchMovies = async () => {
//       try {
//         const options = {
//           method: "GET",
//           headers: {
//             accept: "application/json",
//             Authorization:
//               "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1ZDgyMDlhZTJjODA0OTY3OGJiOGI3MjA1YWE1M2EyMCIsIm5iZiI6MTcxNzUwMTM2Ny44NDE5OTk4LCJzdWIiOiI2NjVlZmRiNzhkZGMzMjBkZTI5ZDc5MTEiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.5Ruo0CjzFl2e7Y8GJvZdFWNCJ2qTC1ntwXElwJqsL54",
//           },
//         };

//         const response = await fetch(
//           `https://api.themoviedb.org/3/movie/${
//             category ? category : "now_playing"
//           }?language=en-US&page=1`,
//           options
//         );

//         const data = await response.json();
//         // console.log(data);
//         setCards(data.results);
//       } catch (err) {
//         console.error("Failed to fetch movies:", err);
//       }
//     };

//     fetchMovies();
//   }, []);
//   // console.log(cards);
//   useEffect(() => {
//     const refCurrent = cardRef.current;
//     const handleWheel = (e) => {
//       e.preventDefault();
//       refCurrent.scrollLeft += e.deltaY;
//     };

//     if (refCurrent) {
//       refCurrent.addEventListener("wheel", handleWheel, { passive: false });
//     }

//     return () => {
//       if (refCurrent) {
//         refCurrent.removeEventListener("wheel", handleWheel);
//       }
//     };
//   }, []);

//   return (
//     <div className="titleCards">
//       <h2>{title ? title : "Popular on Netflix"}</h2>
//       <div className="card-list" ref={cardRef}>
//         {/* {card.map((ele, idx) => (
//           <div className="card" key={idx}>
//             <img
//               loading="lazy"
//               src={`https://image.tmdb.org/t/p/w500/${ele.backdrop_path}`}
//               alt={ele.title}
//             />
//             <img src={ele.image} alt={ele.name} />
//             <p>{ele.original_title}</p>
//           </div>
//         ))} */}
//         {cards.map((ele, idx) => {
//           console.log(ele.id);
//           return (
//             <Link to={`/player/${ele.id}`} className="card" key={idx}>
//               <img
//                 loading="lazy"
//                 src={`https://image.tmdb.org/t/p/w500/${ele.backdrop_path}`}
//                 alt={ele.title}
//               />
//               {/* <p>{ele.original_title}</p> */}
//             </Link>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default TitleCards;
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const TitleCards = ({
  title = "Popular on Netflix",
  category = "now_playing",
}) => {
  const cardRef = useRef(null);
  const [cards, setCards] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const options = {
          method: "GET",
          headers: {
            accept: "application/json",
            Authorization:
              "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1ZDgyMDlhZTJjODA0OTY3OGJiOGI3MjA1YWE1M2EyMCIsIm5iZiI6MTcxNzUwMTM2Ny44NDE5OTk4LCJzdWIiOiI2NjVlZmRiNzhkZGMzMjBkZTI5ZDc5MTEiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.5Ruo0CjzFl2e7Y8GJvZdFWNCJ2qTC1ntwXElwJqsL54",
          },
        };

        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${category}?language=en-US&page=1`,
          options
        );
        const data = await response.json();

        if (data?.results) {
          setCards(data.results);
        }
      } catch (err) {
        console.error("Failed to fetch movies:", err);
      }
    };

    fetchMovies();
  }, [category]);

  useEffect(() => {
    const refCurrent = cardRef.current;
    const handleWheel = (e) => {
      e.preventDefault();
      refCurrent.scrollLeft += e.deltaY;
    };

    if (refCurrent) {
      refCurrent.addEventListener("wheel", handleWheel, { passive: false });
    }

    return () => {
      if (refCurrent) {
        refCurrent.removeEventListener("wheel", handleWheel);
      }
    };
  }, []);

  return (
    <div className="titleCards">
      <h2>{title}</h2>
      <div className="card-list" ref={cardRef}>
        {cards.map((ele) => (
          <Link to={`/player/${ele.id}`} className="card" key={ele.id}>
            <img
              loading="lazy"
              src={
                ele.backdrop_path
                  ? `https://image.tmdb.org/t/p/w500/${ele.backdrop_path}`
                  : "/placeholder.jpg" // fallback if no image
              }
              alt={ele.title || ele.name || "Movie Poster"}
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TitleCards;
