const Images = ({ photo, size }) => {
  return (
    <img
      src={photo}
      alt="photo"
      className={
        size === "large" 
          ? "w-full h-auto object-contain"
          : "w-30"
      }
    />
  );
};

export default Images;