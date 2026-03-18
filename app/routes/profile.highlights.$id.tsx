import { useLoaderData, type LoaderFunctionArgs } from "react-router";
import HighlightStory from "~/components/HighlightStory";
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
    return response.data as Highlight;
  } catch (error) {
    console.error("Failed to load highlight:", error);
    throw new Response("Highlight not found", { status: 404 });
  }
}

export default function HighlightDetails() {
  const highlight = useLoaderData() as Highlight;

  return <HighlightStory highlight={highlight} />;
}