import { useLoaderData, type LoaderFunctionArgs } from "react-router";
import { api } from "~/services/api";

type Highlight = {
  id: number;
  title: string;
  cover_image_url: string;
};

export async function loader({ params }: LoaderFunctionArgs) {
  const highlightId = params.id;

  try {
    const response = await api.get(`/highlights/${highlightId}`);
    return response.data;
  } catch (error) {
    console.error("Failed to load highlight:", error);
    throw new Response("Highlight not found", { status: 404 });
  }
}

export default function HighlightDetails() {
  const highlight = useLoaderData() as Highlight;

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