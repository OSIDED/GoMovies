import {React} from"react";
import '../Styles/LandingPage.css';
import cocoImage from"../assets/coco.jpg";
import wickedImage from"../assets/wicked.jpg";
import personImage from"../assets/person.png";
import lokiImage from"../assets/loki.jpg";
import thelordoftheringsImage from"../assets/thelordoftherings.jpg";
import theboysImage from"../assets/theboys.jpg";
import squidgameImage from"../assets/squidgame.jpg";
import agathaallalongImage from"../assets/agathaallalong.jpg";
import gameofthronesImage from"../assets/gameofthrones.jpg";
import thehungergamesImage from"../assets/thehungergames.jpg";
 import moonknightImage from"../assets/moonknight.jpg";
 import wednesdayImage from"../assets/wednesday.jpg";
 import vikingsImage from"../assets/vikings.jpg";
 import thewitcherImage from"../assets/thewitcher.jpg";
 import parasitethegrayImage from"../assets/parasitethegray.jpg";
 import allofusaredeadImage from"../assets/allofusaredead.jpg";
 import houseofthedragonImage from"../assets/houseofthedragon.jpg";
 import harrypotterImage from"../assets/harrypotter.jpg";
 import avatarImage from"../assets/avatar.jpg";
 import fromImage from"../assets/from.jpg";
 import peakyblindersImage from"../assets/peakyblinders.jpg";
import {Outlet,Link } from "react-router-dom";


export const Logo = () =>{
    return(
        <div  className="logo">
        <h3>GO <span>movies</span></h3>
        </div>  
    )
}
export const Sbar = () =>{
    return(
         <div className="searchbar">
        <input type="text"  placeholder="Enter keywords..."  />
       </div>
    )
}
export const Lbutton = () =>{
    return(
        <div className="login">
        <span> <img src={personImage} alt="login"/>Login</span>
        </div>
    )
}
 

export const Pagination = () =>{
    return(
         <div className="pagination">
        <button> &#9664;</button>
        <button>1</button>
        <button>2</button>
        <button>3</button>
        <button>4</button>
        <button>5</button>
        <button>&#9654;</button>
        </div>
    )
}
 
   
   
const LandingPage = () =>{
    return(
        <main>
        <nav className="topnav">
          <Logo />
          <li><Link to="/">Home</Link> </li>
        <li><Link to="">Genre</Link></li>
        <li>Country</li>
        <li>Movies</li>
        <li>TV shows</li>
        <li>Top IMDB</li>
        <li>Android App</li>
        
        <Sbar /><Lbutton />
  
      </nav> 
      <br /><br/><br/>
      <p className="pop">Popular TV Shows</p>
      <div className="filt">
          <button>Filter</button>
        </div>
        <Pagination />
        <br/>
         <div className="grid-container">
      <div className="item">
        <img src={cocoImage} alt="coco"/>
        <h4>Coco</h4>
        <p>Anime</p>
        <button>HD</button>
      </div>
      <div className="item">
        <img src={wickedImage} alt="wicked"/>
        <h4>Wicked</h4>
        <p>Movie</p>
        <button>HD</button>
      </div>
      <div className="item">
        <img src={theboysImage} alt="theboys"/>
        <h4>The Boys</h4>
        <p>SS4 . EPS10</p>
        <button>TV</button>

      </div>
      <div className="item">
      <img src={thelordoftheringsImage}/>
        <h4>The lord of the rings</h4>
        <p>SS1 . EPS5</p>
        <button>TV</button>
      </div>
      <div className="item">
        <img src={lokiImage}/>
        <h4>Loki</h4>
        <p>SS2 .EPS8</p>
        <button>TV</button>
      </div>
      <div className="item">
        <img src={squidgameImage}/>
        <h4>Squid Game</h4>
        <p>SS3 .EPS6</p>
        <button>TV</button>
      </div>
      <div className="item">
        <img src={agathaallalongImage} alt="agathaallalong"/>
        <h4>Agatha all along</h4>
        <p>SS3 . EPS2</p>
        <button>TV</button>
      </div>
      <div className="item">
        <img src={gameofthronesImage} alt="gameofhrones"/>
        <h4>Game of thrones</h4>
        <p>SS3 . EPS9</p>
        <button>TV</button>
      </div>
      <div className="item">
        <img src={thehungergamesImage} alt="thehungergames"/>
        <h4>The Hunger games</h4>
        <p>SS3 . EPS 9</p>
        <button>TV</button>
      </div>
      <div className="item">
        <img src={thewitcherImage} alt="thewitcher"/>
        <h4>The Witcher</h4>
        <p>SS5 .EPS2</p>
        <button>TV</button>
      </div>
      <div className="item">
        <img src={vikingsImage} alt="vikingsimage"/>
        <h4>Vikings</h4>
        <p>SS2 . EPS1</p>
        <button>TV</button>
      </div>
      <div className="item">
        <img src={wednesdayImage} alt="wednesday"/>
        <h4>Wednesday</h4>
        <p>SS1 . EPS8</p>
        <button>TV</button>
      </div>
      <div className="item">
        <img src={moonknightImage} alt="moonknight"/>
        <h4>Moonknight</h4>
        <p>SS3 .EPS6</p>
        <button>TV</button>
      </div>
      <div className="item"> 
        <img src={allofusaredeadImage} alt="allofusaredead"/>
        <h4>ALl of us are dead</h4>
        <p>SS2 . EPS3</p>
        <button>TV</button>
      </div>
      <div className="item">
        <img src={parasitethegrayImage} alt="parasitethegray"/>
        <h4>Parasite the gray</h4>
        <p>SS1 . EPS10</p>
        <button>TV</button>
      </div>
      <div className="item">
        <img src={houseofthedragonImage} alt="houseofthedragon"/>
        <h4>HOuse of the dragon</h4>
        <p>SS4 . EPS12</p>
        <button>TV</button>
      </div>
      <div className="item">
        <img src={harrypotterImage} alt="harryporter"/>
        <h4>Harry potter</h4>
        <p>Movie</p>
        <button>HD</button>
      </div>
      <div className="item">
        <img src={fromImage} alt="from"/>
        <h4>From</h4>
        <p>SS1 .EPS5</p>
        <button>TV</button>
      </div>
      <div className="item">
        <img src={avatarImage} alt="avatar"/>
        <h4>Avatar</h4>
        <p>Movie</p>
        <button>HD</button>
      </div>
      <div className="item">
        <img src={peakyblindersImage} alt="peakyblinders"/>
        <h4>Peaky BLinders</h4>
        <p>SS3 . EPS4</p>
        <button>TV</button>
      </div>
    </div>
      <Pagination />
        <div className="footer">
          <div className="foot">
            <Logo/>
          </div>
          <div className="foot">
            <p>GoMovies is a Free Movies streaming site with zero
               adds.We let you watch movies online without having 
               to register or paying,with over 10000 movies and TV-Series.
               You can also download full movies from 
               GoMovies and watch it later if you want. </p>
        </div>
        <div className="foot">
          <p className="sm">GoMovies does not store any files on our
            server, we only linked to the media which is 
            hosted on 3rd party services.
          </p>
        </div>
        <div className="foot">
          <p>&copy; Gomovies</p>
          </div>
        <div className="foot">
          <Link>Android App -</Link>
          <Link> Terms of service -</Link>
          <Link> Contact -</Link>
          <Link> Sitemap -</Link>
          <Link>FAQ</Link>
        </div>
        <div className="foot"></div>
        </div>
      
        </main>
    )
}


export default LandingPage;