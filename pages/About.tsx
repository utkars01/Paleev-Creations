import React from 'react';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-primary py-24 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">About Paleev Creations</h1>
        <h2 className="text-xl font-bold text-accent mb-6 uppercase tracking-wider">CREATING FASHION WITH PASSION</h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          We are more than just a brand. We are a statement of elegance, sustainability, and innovation.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <h2 className="text-3xl font-serif font-bold mb-6 text-gray-900">Our Story</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Founded in 2023, Paleev Creations started with a simple mission: to make premium fashion accessible to everyone in India. 
              We believe that style is a personal journey, and we are here to guide you through it with our curated collections 
              for men, women, and kids.
            </p>
            <p className="text-gray-600 leading-relaxed">
              From humble beginnings in a small studio in Mumbai, we have grown into a nationwide community of fashion enthusiasts.
              Our commitment to quality fabrics and sustainable practices sets us apart.
            </p>
          </div>
          <div className="h-96 rounded-2xl overflow-hidden shadow-xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
            <img 
              src="https://images.unsplash.com/photo-1596356453261-0d265ae2520a?q=80&w=2000&auto=format&fit=crop" 
              alt="Our Workshop" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6 border border-gray-100 rounded-xl hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">1</div>
            <h3 className="font-bold text-lg mb-2">Quality First</h3>
            <p className="text-gray-500 text-sm">We never compromise on the fabric or the stitching.</p>
          </div>
          <div className="p-6 border border-gray-100 rounded-xl hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">2</div>
            <h3 className="font-bold text-lg mb-2">Customer Centric</h3>
            <p className="text-gray-500 text-sm">Your satisfaction is our passion.</p>
          </div>
          <div className="p-6 border border-gray-100 rounded-xl hover:shadow-lg transition-shadow">
             <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">3</div>
            <h3 className="font-bold text-lg mb-2">Sustainable</h3>
            <p className="text-gray-500 text-sm">We are committed to reducing our carbon footprint.</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;