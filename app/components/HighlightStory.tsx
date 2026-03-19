type Highlight = {
  id: number;
  title: string;
  cover_image_url: string;
};

type HighlightStoryProps = {
  highlight: Highlight;
};

export default function HighlightStory({
  highlight,
}: HighlightStoryProps) {
  return (
    <div className="mt-10 text-center">
      <h1 className="mb-4 text-2xl font-bold">{highlight.title}</h1>
      <img
        src={highlight.cover_image_url}
        alt={highlight.title}
        className="mx-auto h-60 w-60 object-cover"
      />
    </div>
  );
}