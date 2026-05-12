import Navbar from "../components/Navbar";
import VideoCard from "../components/VideoCard";
import videos from "../data/videos";

function Home() {
  return (
    <div className="home">
      <Navbar />

      <div className="banner">
        <img
          src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
          alt="banner"
        />
      </div>

      <h2 className="section-title">Popular Shows</h2>

      <div className="video-grid">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
}

export default Home;