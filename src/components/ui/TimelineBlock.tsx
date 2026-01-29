import { Timeline, TimelineItem } from './Timeline';

export type TimelineMilestone = {
  id: string;
  date: string;
  title: string;
  description?: string;
  right?: string;
};

interface TimelineBlockProps {
  milestones: TimelineMilestone[];
  className?: string;
}

export const TimelineBlock = ({ milestones, className }: TimelineBlockProps) => {
  return (
    <div className={`${className ?? ''}`.trim()}>
      <Timeline>
        {milestones.map((m) => (
          <TimelineItem key={m.id} title={m.title} detail={m.description} meta={m.date} right={m.right ? <div className="text-xs text-gray-500">{m.right}</div> : undefined} />
        ))}
      </Timeline>
    </div>
  );
};
