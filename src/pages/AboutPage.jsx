
import Footer from '../components/Footer';

const ourTeams = [
  { name: 'Chef Raj Patel', role: 'Master Chef', img: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { name: 'Priya Sharma', role: 'Head of Delivery', img: 'https://randomuser.me/api/portraits/women/44.jpg' },
  { name: 'Arjun Kumar', role: 'Quality Control', img: 'https://randomuser.me/api/portraits/men/75.jpg' },
  { name: 'Neha Gupta', role: 'Customer Happiness', img: 'https://randomuser.me/api/portraits/women/68.jpg' }
]

const chooseUs = [
  { icon: '🍳', title: 'Authentic Recipes', desc: 'Traditional dishes made with authentic recipes passed down through generations' },
  { icon: '🚴', title: 'Fast Delivery', desc: 'Hot meals delivered to your door in 30 minutes or less' },
  { icon: '🌱', title: 'Fresh Ingredients', desc: 'We source only the freshest local ingredients daily' }
]

const AboutPage = () => {
  return (
    <section className="bg-white py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">About SpiceRoute</h1>
          
          <div className="mb-12">
            <div className="bg-orange-50 rounded-lg p-6 mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Born from a love of authentic home cooking, SpiceRoute began in 2020 when our founder couldn't find 
                quality Indian food in his new city. What started as a small cloud kitchen has grown into a beloved 
                food delivery service bringing traditional flavors to your doorstep.
              </p>
              <p className="text-gray-600">
                Every dish tells a story - of family recipes, carefully balanced spices, and the warmth of a home-cooked meal.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-amber-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Our Mission</h3>
                <p className="text-gray-600">
                  To deliver authentic, flavorful meals that transport you to the streets and homes of India, 
                  using traditional cooking methods and the freshest ingredients.
                </p>
              </div>
              <div className="bg-amber-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Our Values</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Authenticity in every bite</li>
                  <li>Consistent quality and taste</li>
                  <li>Supporting local farmers and producers</li>
                  <li>Making traditional cuisine accessible to all</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Meet Our Kitchen Family</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {ourTeams.map((member, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden text-center">
                  <img src={member.img} alt={member.name} className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-gray-800">{member.name}</h3>
                    <p className="text-amber-600">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-orange-50 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Why Foodies Love Us</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {chooseUs.map((item, index) => (
                <div key={index} className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 bg-gray-100 rounded-lg p-6 mb-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Our Kitchen Promise</h2>
            <p className="text-gray-600 text-center">
              We cook like we would for our own family - no shortcuts, no compromise on quality, 
              and always with love in every dish.
            </p>
          </div>
        </div>
      </div>
      <Footer/>
    </section>
  );
};

export default AboutPage;