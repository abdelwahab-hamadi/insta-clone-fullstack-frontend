type HighlightStoryProps = {
  highlight: {
    id: number;
    title: string;
    cover_image_url: string;
  };
};

export function HighlightStory({ highlight }: HighlightStoryProps) {
  return (
    <div className="text-center mt-10">
      <h1 className="text-2xl font-bold mb-4">{highlight.title}</h1>
      <img
        src={highlight.cover_image_url}
        alt={highlight.title}
        className="mx-auto w-60 h-60 object-cover"
      />
    </div>
  );
}