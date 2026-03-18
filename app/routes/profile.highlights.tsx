import { useLoaderData } from "react-router";
import HighlightBubble from "~/components/HighlightBubble";
import { api } from "~/services/api";

type Highlight = {
  id: number;
  title: string;
  cover_image_url: string;
};

export async function loader() {
  try {
    const response = await api.get("/highlights");
    return response.data as Highlight[];
  } catch (error) {
    console.error("Failed to load highlights:", error);
    throw new Response("Could not load highlights.", { status: 500 });
  }
}

export default function Highlights() {
  const highlights = useLoaderData() as Highlight[];

  return (
    <div className="flex gap-4 overflow-x-auto p-4">
      {highlights.map((highlight) => (
        <HighlightBubble key={highlight.id} highlight={highlight} />
      ))}
    </div>
  );
}