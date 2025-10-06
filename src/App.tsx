
import './App.css'
import Header from './components/head/Header'
import SearchBox from './components/search/SearchBox'
import SuggestedSlider from './components/movieslider/SuggestedMovieSlider'
import SuggestedTVSlider from './components/movieslider/SuggestedSeriesSlider'
import RecommendationSlider from './components/movieslider/RecommendationSlider'
import SuggestedAnimationSlider from './components/movieslider/SuggestedAnimationSlider'
import SuggestedActionSlider from './components/movieslider/SuggestedActionSlider'
import ActionSlider from './components/movieslider/ActionSlider'
import SuggestedDramaSlider from './components/movieslider/SuggestedDramaSlider'
import SuggestedComedySlider from './components/movieslider/SuggestedComedySlider'
import SuggestedHorrorSlider from './components/movieslider/SuggestedHorrorSlider'
import JoinUs from './components/join/JoinUs'

export default function App() {

  return (
    <>
    <Header />
    <main className='mx-20'>
    <SearchBox/>
    <SuggestedSlider/>
    <SuggestedTVSlider/>
    <RecommendationSlider/>
    <SuggestedAnimationSlider/>
    <SuggestedActionSlider/>
    <ActionSlider/>
    <SuggestedDramaSlider/>
    <SuggestedComedySlider/>
    <SuggestedHorrorSlider/>
    <JoinUs/>
    </main>
    </>
  )
}

