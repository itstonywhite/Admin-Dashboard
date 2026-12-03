function TitleSection({ title, buttons }) {
  return (
    <div className="flex flex-wrap justify-between items-center gap-3">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold font-inter">{title}</h2>
      </div>

      <div className="flex items-center gap-3">{buttons}</div>
    </div>
  );
}

export default TitleSection;
