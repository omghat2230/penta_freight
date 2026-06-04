import tech from "../assets/tech.mp4";

const VideoComponents = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={tech} type="video/mp4" />
      </video>
    </div>
  );
};

export default VideoComponents;