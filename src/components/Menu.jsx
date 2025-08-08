import veg from "../assets/img/veg.jpg";
import nonveg from "../assets/img/nonveg.jpg";
import food from "../assets/img/food.jpg";

const dishes = [
  {
    id: 1,
    name: "Paneer Tikka",
    imageUrl: food,
    category: "all",
    cookTime: 25,
    price: 180
  },
  {
    id: 2,
    name: "Masala Dosa",
    imageUrl: veg,
    category: "vegetarian",
    cookTime: 15,
    price: 90
  },
  {
    id: 3,
    name: "Chettinad Chicken",
    imageUrl: nonveg,
    category: "non-vegetarian",
    cookTime: 35,
    price: 240
  }
];

const Menu = () => {
  return (
    <section className="bg-white dark:bg-black text-black dark:text-white py-16 px-5 lg:px-14 transition-colors duration-300">
      <div className="text-center mb-12">
        <p className="text-orange-500 font-medium uppercase tracking-wider mb-2">
          Our Menu
        </p>
        <h2 className="text-3xl md:text-4xl font-bold">Categories For You</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 text-center">
        {dishes.map((dish) => (
          <div 
            className="group bg-gray-100 dark:bg-[#1F1D2B] p-6 rounded-2xl hover:bg-orange-500 dark:hover:bg-orange-500 transition-all duration-300"
            key={dish.id} // Added key prop for list rendering
          >
            <div className="relative mb-4">
              <img 
                src={dish.imageUrl} 
                alt={dish.name} 
                className="mx-auto w-full h-50 object-cover rounded-lg"
              />
              <span className="absolute -top-3.5 -left-4 bg-orange-500 text-white group-hover:bg-black text-xs px-2 py-1 rounded-md">
                {dish.category}
              </span>
            </div>
            <h3 className="text-xl font-semibold mb-2 group-hover:text-white transition-colors duration-300">
              {dish.name}
            </h3>
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-600 dark:text-gray-300 group-hover:text-white">
                {dish.cookTime} mins
              </p>
              <p className="text-lg font-bold text-orange-500 group-hover:text-white transition-colors duration-300">
                ₹{dish.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Menu;
