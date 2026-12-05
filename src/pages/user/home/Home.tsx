import ComingUpNext from "../../../components/user/home/comingUpNext/ComingUpNext";
import ExperienceGallery from "../../../components/user/home/experienceGallery/ExperienceGallery";
import ExploreCategories from "../../../components/user/home/exploreCategories/ExploreCategories";
import FeaturedExperiences from "../../../components/user/home/featuredExperiences/FeaturedExperiences";
import Hero from "../../../components/user/home/HeroSection";
import HowItWorks from "../../../components/user/home/HowItWorks";
import TrendingExperiences from "../../../components/user/home/trendingExperiences/TrendingExperiences";
import WeekendSpecial from "../../../components/user/home/weekendSpecial/WeekendSpecial";

const Home = () => {
  return (
    <main>
      <Hero />
      <ExploreCategories />
      <FeaturedExperiences />
      <TrendingExperiences />
      <HowItWorks />
      <ComingUpNext />
      <ExperienceGallery />
      <WeekendSpecial />
    </main>
  );
};

export default Home;
