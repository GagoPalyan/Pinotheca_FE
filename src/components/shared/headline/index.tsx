interface HeadlineProps {
  title: string;
  description: string;
}

function Headline({ title, description }: HeadlineProps) {
  return (
    <section className="w-container mb-10">
      <div
        className="w-full h-full flex flex-col gap-4 items-center bg-cover bg-no-repeat bg-center py-16 text-center text-gray-950 font-[Lora] px-4"
        style={{ backgroundImage: "url('/images/headline-bg.webp')" }}
      >
        <h1 className="text-5xl">{title}</h1>
        <p className="max-w-2xl text-xl text-gray-700">{description}</p>
      </div>
    </section>
  );
}

export default Headline;
