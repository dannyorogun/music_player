import { BrowserRouter, Routes, Route} from "react-router-dom"
import MusicPlayer from "./components/MusicPlayer"
import AllSongs from "./components/AllSongs"
import PlayList from "./components/PlayList"

export default function App(){
  return (
    <BrowserRouter>
    <div className="app">
    <main className="app-main">
      <div className="player-section">
        <MusicPlayer/>

      </div>
      <div className="content-section">
        <Routes>
          <Route path="/" element = {<AllSongs/>}/>
          <Route path="/playlist" element = {<PlayList/>}/>
        </Routes>

      </div>
    </main>
    </div>
    </BrowserRouter>
  )
}
