import React, { useState } from "react";
import {
  Calendar,
  Play,
  Image,
  ChevronLeft,
  ChevronRight,
  Filter,
  Search,
  Heart,
  Share2,
} from "lucide-react";

const ExploreMoments = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");

  const galleryCategories = [
    { id: "all", name: "All Moments", count: 245 },
    { id: "academic", name: "Academic Events", count: 56 },
    { id: "sports", name: "Sports Day", count: 48 },
    { id: "cultural", name: "Cultural Programs", count: 67 },
    { id: "celebrations", name: "Celebrations", count: 42 },
    { id: "field-trips", name: "Field Trips", count: 32 },
  ];

  const photoAlbums = [
    {
      id: 1,
      title: "Annual Sports Day 2024",
      date: "March 15, 2024",
      category: "sports",
      coverImage:
        "./Moments/MomentImg1.jpeg",
      imageCount: 48,
      description:
        "Highlights from our annual sports day featuring track events, team sports, and award ceremonies.",
      images: [
        "./Moments/MomentImg2.jpeg",
        "./Moments/MomentImg3.jpeg",
        "./Moments/MomentImg4.jpeg",
      ],
    },
    {
      id: 2,
      title: "Science Exhibition 2024",
      date: "February 20, 2024",
      category: "academic",
      coverImage:
        "./Moments/MomentImg5.jpeg",
      imageCount: 35,
      description:
        "Students showcasing innovative science projects and experiments.",
      images: [
        "./Moments/MomentImg6.jpeg",
        "./Moments/MomentImg7.jpeg",
        "./Moments/MomentImg8.jpeg",
      ],
    },
    {
      id: 3,
      title: "Cultural Festival 2024",
      date: "January 26, 2024",
      category: "cultural",
      coverImage:
        "./Moments/MomentImg9.jpeg",
      imageCount: 67,
      description:
        "Celebrating diversity through music, dance, and theatrical performances.",
      images: [
        "./Moments/MomentImg10.jpeg",
        "./Moments/MomentImg11.jpeg",
        "./Moments/MomentImg12.jpeg",
      ],
    },
    {
      id: 4,
      title: "Graduation Ceremony 2024",
      date: "March 25, 2024",
      category: "celebrations",
      coverImage:
        "./Moments/MomentImg13.jpeg",
      imageCount: 42,
      description:
        "Celebrating the achievements of our graduating class of 2024.",
      images: [
        "./Moments/MomentImg14.jpeg",
        "./Moments/MomentImg15.jpeg",
        "./Moments/MomentImg16.jpeg",
      ],
    },
    {
      id: 5,
      title: "Educational Trip to Science Museum",
      date: "February 10, 2024",
      category: "field-trips",
      coverImage:
        "./Moments/MomentImg17.jpeg",
      imageCount: 28,
      description:
        "Students exploring interactive exhibits and learning through hands-on experiences.",
      images: [
        "./Moments/MomentImg18.jpeg",
        "./Moments/MomentImg19.jpeg",
        "./Moments/MomentImg20.jpeg",
      ],
    },
    {
      id: 6,
      title: "Art & Craft Exhibition",
      date: "January 15, 2024",
      category: "cultural",
      coverImage:
        "./Moments/MomentImg21.jpeg",
      imageCount: 45,
      description:
        "Showcasing creative talents of our students through various art forms.",
      images: [
        "./Moments/MomentImg22.jpeg",
        "./Moments/MomentImg23.jpeg",
        "./Moments/MomentImg24.jpeg",
      ],
    },
  ];

  const featuredVideos = [
    {
      id: 1,
      title: "Annual Day Performance 2024",
      thumbnail:
        "./Moments/MomentImg25.jpeg",
      duration: "12:45",
      views: "2.3K",
      date: "March 20, 2024",
    },
    {
      id: 2,
      title: "Sports Day Highlights",
      thumbnail:
        "./Moments/MomentImg26.jpeg",
      duration: "8:32",
      views: "1.8K",
      date: "March 16, 2024",
    },
    {
      id: 3,
      title: "Science Project Presentations",
      thumbnail:
        "./Moments/MomentImg27.jpeg",
      duration: "15:20",
      views: "1.2K",
      date: "February 22, 2024",
    },
    {
      id: 4,
      title: "Student Art Corner Showcase",
      thumbnail:
        "./Moments/MomentImg28.webp",
      duration: "6:18",
      views: "950",
      date: "January 18, 2024",
    },
  ];

  const studentArtwork = [
    {
      id: 1,
      title: "Nature's Symphony",
      artist: "Sarah Johnson, Grade 10",
      type: "Watercolor Painting",
      image:
        "./Moments/MomentImg29.jpeg",
      description:
        "A beautiful landscape painting depicting the harmony between nature and wildlife.",
    },
    {
      id: 2,
      title: "Dreams of Tomorrow",
      artist: "Arjun Patel, Grade 9",
      type: "Digital Art",
      image:
        "./Moments/MomentImg30.jpeg",
      description:
        "A futuristic vision of technology and humanity working together.",
    },
    {
      id: 3,
      title: "The Journey Within",
      artist: "Priya Sharma, Grade 11",
      type: "Poetry",
      image:
        "./Moments/MomentImg31.jpeg",
      description:
        "A heartfelt poem about self-discovery and personal growth during teenage years.",
    },
    {
      id: 4,
      title: "Unity in Diversity",
      artist: "Rahul Kumar, Grade 8",
      type: "Mixed Media",
      image:
        "./Moments/MomentImg32.jpeg",
      description:
        "An artistic representation of cultural diversity and acceptance.",
    },
  ];

  const filteredAlbums = photoAlbums.filter((album) => {
    const matchesCategory =
      selectedCategory === "all" || album.category === selectedCategory;
    const matchesSearch =
      album.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      album.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const nextSlide = () => {
    if (selectedAlbum) {
      setCurrentSlide((prev) => (prev + 1) % selectedAlbum.images.length);
    }
  };

  const prevSlide = () => {
    if (selectedAlbum) {
      setCurrentSlide(
        (prev) =>
          (prev - 1 + selectedAlbum.images.length) % selectedAlbum.images.length
      );
    }
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-pink-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Explore Moments
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the vibrant life at OB365 through our gallery of
              memories, celebrations, achievements, and creative expressions.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            {/* Search Bar */}
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search albums..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-offset-2 transition-all duration-200"
                style={{ "--tw-ring-color": "var(--color-primary)" }}
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-600" />
              <div className="flex flex-wrap gap-2">
                {galleryCategories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                      selectedCategory === category.id
                        ? "text-white shadow-lg"
                        : "text-gray-700 bg-gray-100 hover:bg-gray-200"
                    }`}
                    style={
                      selectedCategory === category.id
                        ? {
                            backgroundColor: "var(--color-primary)",
                          }
                        : {}
                    }
                  >
                    {category.name} ({category.count})
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Albums Gallery */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Photo Albums
            </h2>
            <p className="text-xl text-gray-600">
              Captured moments from our school events and activities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAlbums.map((album) => (
              <div
                key={album.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group"
                onClick={() => {
                  setSelectedAlbum(album);
                  setCurrentSlide(0);
                }}
              >
                <div className="relative">
                  <img
                    src={album.coverImage}
                    alt={album.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
                  <div className="absolute top-4 right-4 bg-black bg-opacity-70 text-white px-2 py-1 rounded-lg text-sm">
                    <Image className="inline h-4 w-4 mr-1" />
                    {album.imageCount}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-gray-900">
                      {album.title}
                    </h3>
                    <div className="flex items-center space-x-2">
                      <Heart className="h-4 w-4 text-gray-400 hover:text-red-500 cursor-pointer transition-colors duration-200" />
                      <Share2 className="h-4 w-4 text-gray-400 hover:text-blue-500 cursor-pointer transition-colors duration-200" />
                    </div>
                  </div>
                  <div className="flex items-center text-gray-600 text-sm mb-3">
                    <Calendar className="h-4 w-4 mr-1" />
                    {album.date}
                  </div>
                  <p className="text-gray-600 text-sm">{album.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Album Modal */}
      {selectedAlbum && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <div className="max-w-4xl w-full">
            <div className="relative">
              <img
                src={selectedAlbum.images[currentSlide]}
                alt={selectedAlbum.title}
                className="w-full h-96 object-cover rounded-lg"
              />

              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all duration-200"
              >
                <ChevronLeft className="h-6 w-6 text-gray-800" />
              </button>

              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all duration-200"
              >
                <ChevronRight className="h-6 w-6 text-gray-800" />
              </button>

              <button
                onClick={() => setSelectedAlbum(null)}
                className="absolute top-4 right-4 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all duration-200"
              >
                <span className="text-gray-800 text-xl">×</span>
              </button>
            </div>

            <div className="bg-white rounded-lg mt-4 p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {selectedAlbum.title}
              </h3>
              <p className="text-gray-600 mb-4">{selectedAlbum.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  {selectedAlbum.date}
                </span>
                <span className="text-sm text-gray-500">
                  Image {currentSlide + 1} of {selectedAlbum.images.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Featured Videos */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Featured Videos
            </h2>
            <p className="text-xl text-gray-600">
              Watch highlights from our celebrations and events
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredVideos.map((video) => (
              <div
                key={video.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group"
              >
                <div className="relative">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                    <Play className="h-12 w-12 text-white opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs">
                    {video.duration}
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {video.title}
                  </h3>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{video.views} views</span>
                    <span>{video.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Art Corner */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Student Art Corner
            </h2>
            <p className="text-xl text-gray-600">
              Celebrating creativity and artistic expression
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {studentArtwork.map((artwork) => (
              <div
                key={artwork.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="relative">
                  <img
                    src={artwork.image}
                    alt={artwork.title}
                    className="w-full h-48 object-cover"
                  />
                  <div
                    className="absolute top-4 left-4 px-2 py-1 rounded-lg text-white text-xs font-medium"
                    style={{ backgroundColor: "var(--color-primary)" }}
                  >
                    {artwork.type}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {artwork.title}
                  </h3>
                  <p
                    className="font-medium mb-3"
                    style={{ color: "var(--color-primary)" }}
                  >
                    {artwork.artist}
                  </p>
                  <p className="text-gray-600 text-sm">{artwork.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              className="px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300 hover:shadow-lg transform hover:scale-105"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              View All Artwork
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ExploreMoments;
