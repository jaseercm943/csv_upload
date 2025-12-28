const Stack = ({ children, spacing = "0", direction = "column" }) => {
  return (
    <section
      style={{
        display: "flex",
        flexDirection: direction,
        gap: spacing,
      }}
    >
      {children}
    </section>
  );
};

export default Stack;
