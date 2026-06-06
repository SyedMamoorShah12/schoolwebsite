import React from 'react';

const About = () => {
  return (
    <div className="bg-white">
      {/* Banner */}
      <section className="bg-primary py-20 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">About Elite School</h1>
          <p className="text-lg text-gray-300">Nurturing Excellence Since 1995</p>
        </div>
      </section>

      {/* History */}
      <section className="py-20">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold mb-6 text-primary">Our Rich <span className="text-secondary underline">History</span></h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Founded in 1995, Elite School began with a small vision: to provide quality education that balances traditional values with modern innovation. Over the decades, we have grown into one of the region's leading educational institutions.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our journey has been marked by academic triumphs, sporting successes, and the growth of thousands of students who have gone on to lead successful lives and make significant contributions to society.
            </p>
          </div>
          <div className="md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" 
              alt="School History" 
              className="rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-10 rounded-xl shadow-md border-t-4 border-primary">
            <h3 className="text-2xl font-bold mb-4 text-primary">Our Mission</h3>
            <p className="text-gray-600">
              To provide a comprehensive and challenging curriculum that empowers students to reach their full potential, fostering a passion for learning and a commitment to ethical leadership.
            </p>
          </div>
          <div className="bg-white p-10 rounded-xl shadow-md border-t-4 border-secondary">
            <h3 className="text-2xl font-bold mb-4 text-secondary">Our Vision</h3>
            <p className="text-gray-600">
              To be a premier global educational community known for academic excellence, innovation, and character development, preparing students for the challenges of an ever-changing world.
            </p>
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-3xl font-bold mb-10 text-primary">Principal's <span className="text-secondary">Message</span></h2>
          <div className="bg-white p-8 md:p-12 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80" 
              alt="Principal" 
              className="w-32 h-32 rounded-full object-cover mb-6 border-4 border-secondary shadow-lg"
            />
            <p className="italic text-gray-700 text-lg mb-6 leading-relaxed">
              "At Elite School, we believe that education is not just about books, but about building characters that can stand the test of time. We invite you to be part of our vibrant community where every child's talent is recognized and nurtured."
            </p>
            <h4 className="font-bold text-primary text-xl">Dr. Elizabeth Vance</h4>
            <p className="text-gray-500">Principal, Elite School</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
