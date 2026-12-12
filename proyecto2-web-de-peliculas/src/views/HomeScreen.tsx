import FeaturedMovie from "../components/FeaturedMovie";
import { CategorySlider } from "../components/CategorySlider";

const HomeScreen = () => {
  return (
    <main className="w-full">
      <FeaturedMovie />
      <CategorySlider categoria="Drama" />
      <CategorySlider categoria="Acción" />
      <CategorySlider categoria="Comedia" />
      <CategorySlider categoria="Terror" />
    </main>
  );
};

export default HomeScreen;