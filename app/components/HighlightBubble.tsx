import { Link } from "react-router";

type Highlight = {
  id: number;
  title: string;
  cover_image_url: string;
};

type HighlightBubbleProps = {
  highlight: Highlight;
};

export default function HighlightBubble({
  highlight,
}: HighlightBubbleProps) {
  return (
    <Link
      to={`/profile/highlights/${highlight.id}`}
      className="block text-center"
    >
      <img
        src={highlight.cover_image_url}
        alt={highlight.title}
        className="mx-auto h-20 w-20 rounded-full object-cover"
      />
      <p className="mt-2 text-sm">{highlight.title}</p>
    </Link>
  );
}