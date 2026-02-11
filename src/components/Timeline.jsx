import MomentCard from './MomentCard';

export default function Timeline({ moments, onEdit, onDelete }) {
  const sorted = [...moments].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="timeline-line" />

      {sorted.map(moment => (
        <MomentCard
          key={moment.id}
          moment={moment}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
