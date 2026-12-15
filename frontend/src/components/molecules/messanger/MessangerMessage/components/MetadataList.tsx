import React from 'react';

interface MetadataCardProps {
  title: string;
  description: string;
  image: string;
}

const MetadataCard: React.FC<MetadataCardProps> = ({
  title,
  description,
  image,
}) => (
  <div className="border border-gray-300 rounded p-4 mb-4">
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-gray-700 mb-4">{description}</p>
    {image && (
      <div className="max-w-full overflow-hidden rounded">
        <img src={image} alt="Metadata" className="w-full h-auto rounded" />
      </div>
    )}
  </div>
);

interface MetadataListProps {
  metadata: MetadataCardProps[];
}

const MetadataList: React.FC<MetadataListProps> = ({ metadata }) => (
  <div>
    {metadata.map((meta, index) => (
      <MetadataCard key={index} {...meta} />
    ))}
  </div>
);

export default MetadataList;
