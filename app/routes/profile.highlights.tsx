import { useLoaderData } from "react-router";
import { api } from "~/services/api";

type Highlight = {
  id: number;
  title: string;
  cover_image_url: string;
};

export async function loader() {
  try {
    const response = await api.get("/highlights");
    return response.data;
  } catch (error) {
    console.error("Failed to load highlights:", error);
    throw new Response("Could not load highlights.", { status: 500 });
  }
}

export default function Highlights() {
  const highlights = useLoaderData() as Highlight[];

  return (
    <div className="flex gap-4 overflow-x-auto">
      {highlights.map((h) => (
        <div key={h.id} className="text-center">
          <img
            src={h.cover_image_url}
            alt={h.title}
            className="w-20 h-20 rounded-full object-cover"
          />
          <p className="text-sm mt-2">{h.title}</p>
        </div>
      ))}
    </div>
  );
}