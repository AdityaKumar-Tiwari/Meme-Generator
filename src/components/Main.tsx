// import { useState , useEffect } from "react"

// export default function Main() {
// //Using an object
// const [meme, setMeme] = useState({
//     topText : "One does not simply",
//     bottomText : "Walk into Mordor",
//     imageUrl :"http://i.imgflip.com/1bij.jpg"
// })


// const [allMemes, setAllMemes] = useState<Array<{ url: string }>>([])
// useEffect(() => {
//     fetch("https://api.imgflip.com/get_memes")
//     .then(res => res.json())
//     .then(data => setAllMemes(data.data.memes))
// }, [])

// function getMemeImage(){
//     const randomNumber = Math.floor(Math.random() * allMemes.length);
//     const newMemeUrl = allMemes[randomNumber].url
//     setAllMemes(prev => ({...prev , imageurl : newMemeUrl}))
// }

// function handleChange(event: React.ChangeEvent<HTMLInputElement>){
//     const {value , name} = event.currentTarget
//         setMeme(prev => ({...prev , [name] : value}))
// }
//     return (
//         <main>
//             <div className="form">
//                 <label>Top Text
//                     <input
//                         type="text"
//                         placeholder="One does not simply"
//                         name="topText"
//                         onChange={handleChange}
//                     />
//                 </label>

//                 <label>Bottom Text
//                     <input
//                         type="text"
//                         placeholder="Walk into Mordor"
//                         name="bottomText"
//                         onChange={handleChange}
//                     />
//                 </label>
//                 <button onClick={getMemeImage}>Get a new meme image 🖼</button>
//             </div>
//             <div className="meme">
//                 <img src={meme.imageUrl} />
//                 <span className="top">{meme.topText}</span>
//                 <span className="bottom">{meme.bottomText}</span>
//             </div>
//         </main>
//     )
// }

import { useState } from "react";

export default function Main() {
  const [meme, setMeme] = useState({
    topText: "One does not simply",
    bottomText: "Walk into Mordor",
    imageUrl: "https://api.memegen.link/images/buzz/One_does_not_simply/Walk_into_Mordor.png"
  });

  const memeTemplates = ["buzz", "drake", "doge", "fry", "sad-biden", "awkward", "bad", "aag", "ackbar"];

  function getMemeImage() {
    const randomIndex = Math.floor(Math.random() * memeTemplates.length);
    const template = memeTemplates[randomIndex];

    const top = encodeURIComponent(meme.topText);
    const bottom = encodeURIComponent(meme.bottomText);

    const newUrl = `https://api.memegen.link/images/${template}/${top}/${bottom}.png`;

    setMeme(prev => ({...prev,imageUrl: newUrl}));

    console.log("New meme URL:", newUrl);
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { value, name } = event.currentTarget;
    setMeme(prev => ({ ...prev, [name]: value }));
  }

  return (
    <main>
      <div className="form">
        <label>Top Text
          <input
            type="text"
            placeholder="One does not simply"
            name="topText"
            onChange={handleChange}
          />
        </label>

        <label>Bottom Text
          <input
            type="text"
            placeholder="Walk into Mordor"
            name="bottomText"
            onChange={handleChange}
          />
        </label>

        <button onClick={getMemeImage}>Get a new meme image 🖼</button>
      </div>

      <div className="meme">
        <img src={meme.imageUrl} alt="Meme" />
      </div>
    </main>
  );
}