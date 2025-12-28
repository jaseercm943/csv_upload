const Box = ({ children, padding, border, radius }) => {
  return (
    <section
      style={{
        padding,
        border,
        borderRadius: radius,
        
      }}
      className=""
    >
      {children}
    </section>
  );
};

export default Box;
