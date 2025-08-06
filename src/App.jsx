import Header from "./components/Header";
import Entry from "./components/Entry";
import Contact from "./components/Contact";
import jokesData from "./MyData/jokesData";
import Jokes from "./components/Jokes";
import DestinationData from "./MyData/DestinationData";
export default function App() {
  // const jokeElements = jokesData.map((joke)=>{
  //   return <Jokes setup={joke.setUp} punchline={joke.punchline}/>
  // })
  //map over the array to create an entry component
  const entryElements = DestinationData.map((destination)=>{
    return <Entry
      key={destination.id}
      image={
        {
          src:destination.image.source,
          alt:destination.image.alt
        }
      }
      country={destination.country}
      googleMapsLink={destination.googleMapsLink}
      feature={destination.feature}
      periodOfStay={destination.periodOfStay}
      descriptionOfTheFeature={destination.descriptionOfTheFeature}
    />
  });
  return (
    <>
      <Header />
      <div>
        {entryElements}
      </div>
      {/* <div>
        {jokeElements}
      </div> */}
      {/* <Contact
        image="./src/pictures/Baki.jpeg"
        name="Mr.Baki"
        phoneNumber="(+256)777-888"
        email="baki@gmail.com"
        />
        <Contact
        image="./src/pictures/Sammy.jpeg"
        name="Mr.Sammy"
        phoneNumber="(+256)777-888"const jokeElements = jokesData.map((joke)=>);
        email="sammy@gmail.com"
        />
        <Contact
        image="./src/pictures/kiki.jpeg"
        name="Mrs.Kiki"
        phoneNumber="(+256)777-888"
        email="kiki@gmail.com"
        />
        <Contact
        image="./src/pictures/Nicky.jpeg"
        name="Mrs.Nicky"
        phoneNumber="(+256)777-888"
        email="nicky@gmail.com"
        /> */}
    </>
  );
}
