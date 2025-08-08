import { Card } from "../ui/card";

type NewDataType = {
  author: string;
  content: string;
  description: string;
  publishedAt: string;
  source: {
    name: string;
  };
  title: string;
  urlToImage: string;
};

function New({
  author,
  content,
  description,
  publishedAt,
  source,
  title,
  urlToImage,
}: NewDataType) {
  return (
    <Card className="p-4 shadow-lg">
      <img src={urlToImage} alt={title} className="w-full h-48 object-cover rounded" />
      <h2 className="text-xl font-bold mt-2">{title}</h2>
      <p className="text-sm text-gray-500">{source.name} • {publishedAt}</p>
      <p className="mt-2 text-gray-700">{description}</p>
      <p className="mt-2 text-sm">{content}</p>
      <p className="mt-2 text-xs text-gray-400">By {author}</p>
    </Card>
  );
}

export default New;
