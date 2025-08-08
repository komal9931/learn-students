// import React, { useEffect, useState } from "react";
// import back_icon from "../assets/back_arrow_icon.png";
// import { useParams } from "react-router-dom";
// const Player = () => {
//   const { id } = useParams();
//   console.log(id);
//   const [cards, setCards] = useState({
//     name: "",
//     key: "",
//     published_at: "",
//     typeof: "",
//   });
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
//           `https://api.themoviedb.org/3/tv/${id}/videos?language=en-US`,
//           options
//         );

//         const data = await response.json();
//         // console.log(data);
//         setCards(data.results[0]);
//       } catch (err) {
//         console.error("Failed to fetch movies:", err);
//       }
//     };

//     fetchMovies();
//   }, []);
//   // console.log(cards);

//   return (
//     <>
//       <div className="player">
//         <img src={back_icon} alt="" />
//         <iframe
//           width="560"
//           height="315"
//           src={`https://www.youtube.com/embed/${cards.key}`}
//           title="YouTube video player"
//           frameborder="0"
//           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
//           referrerpolicy="strict-origin-when-cross-origin"
//           allowfullscreen
//         ></iframe>
//         <div className="player-info">
//           <p>{cards.published_at}</p>
//           <p>{cards.name}</p>
//           <p>{cards.typeof}</p>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Player;

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import back_icon from "../assets/back_arrow_icon.png";

const Player = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [video, setVideo] = useState(null);

  useEffect(() => {
    const fetchVideo = async () => {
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
          `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
          options
        );

        const data = await response.json();

        if (data.results && data.results.length > 0) {
          const officialTrailer = data.results.find(
            (vid) => vid.type === "Trailer" || vid.type === "Teaser"
          );
          setVideo(officialTrailer || data.results[0]);
        } else {
          setVideo(null);
        }
      } catch (err) {
        console.error("Failed to fetch video:", err);
      }
    };

    fetchVideo();
  }, [id]);

  return (
    <div className="player">
      <img
        src={back_icon}
        alt="Back"
        className="back-btn"
        onClick={() => navigate(-1)}
        style={{ cursor: "pointer", width: "40px" }}
      />

      {video ? (
        <>
          <iframe
            width="100%"
            height="500"
            src={`https://www.youtube.com/embed/${video.key}`}
            title={video.name}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>

          <div className="player-info">
            <p>
              <strong>Published:</strong>{" "}
              {new Date(video.published_at).toDateString()}
            </p>
            <p>
              <strong>Title:</strong> {video.name}
            </p>
            <p>
              <strong>Type:</strong> {video.type}
            </p>
          </div>
        </>
      ) : (
        <p style={{ marginTop: "2rem" }}>No video available for this movie.</p>
      )}
    </div>
  );
};

export default Player;
